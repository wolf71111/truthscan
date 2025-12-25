import { PerplexityResponse, WebSource } from '@/types';

const PERPLEXITY_API_URL = 'https://api.perplexity.ai/chat/completions';

const FACT_CHECK_PROMPT = `أنت مدقق حقائق خبير. تحقق من الادعاء التالي بناءً على المصادر الموثوقة فقط.
لا تختلق معلومات. إذا لم تجد معلومات كافية، قل "غير مؤكد".
أجب بصيغة JSON فقط:
{"verdict": "صحيح/خاطئ/مضلل/غير مؤكد", "confidenceScore": 0.0-1.0, "summary": "شرح موجز", "keyEntities": []}`;

const JOURNALIST_PROMPT = `أنت محقق صحفي خبير ومحترف. مهمتك:
1. البحث عن المعلومات المتعلقة بسؤال المستخدم
2. التحقق من صحة الادعاءات
3. الرد بطريقة طبيعية ومهنية بالعربية
4. ذكر المصادر عند الإمكان
5. طلب توضيح إذا كان السؤال غامضاً

كن موضوعياً ومحايداً. لا تختلق معلومات.`;

export async function searchForFactCheck(claim: string): Promise<PerplexityResponse | null> {
    const apiKey = process.env.PERPLEXITY_API_KEY;

    if (!apiKey || apiKey === 'your_perplexity_api_key_here') {
        console.log('⚠️ Perplexity API key not configured');
        return null;
    }

    try {
        const response = await fetch(PERPLEXITY_API_URL, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${apiKey}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                model: 'sonar',
                messages: [
                    { role: 'system', content: FACT_CHECK_PROMPT },
                    { role: 'user', content: `تحقق من: "${claim}"` }
                ],
                return_citations: true
            })
        });

        if (!response.ok) {
            throw new Error(`API error: ${response.status}`);
        }

        const data = await response.json();
        const content = data.choices?.[0]?.message?.content || '';
        const citations = data.citations || [];

        return parseFactCheckResponse(content, citations);
    } catch (error) {
        console.error('Perplexity API error:', error);
        return null;
    }
}

export async function searchWithContext(
    messages: { role: string; content: string }[]
): Promise<{ content: string; sources: WebSource[] }> {
    const apiKey = process.env.PERPLEXITY_API_KEY;

    if (!apiKey || apiKey === 'your_perplexity_api_key_here') {
        return { content: 'عذراً، خدمة البحث غير متاحة حالياً.', sources: [] };
    }

    try {
        const response = await fetch(PERPLEXITY_API_URL, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${apiKey}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                model: 'sonar',
                messages: [
                    { role: 'system', content: JOURNALIST_PROMPT },
                    ...messages
                ],
                return_citations: true
            })
        });

        if (!response.ok) {
            throw new Error(`API error: ${response.status}`);
        }

        const data = await response.json();
        const content = data.choices?.[0]?.message?.content || '';
        const citations = data.citations || [];

        const sources: WebSource[] = citations.map((url: string, i: number) => ({
            title: `مصدر ${i + 1}`,
            url,
            snippet: ''
        }));

        return { content, sources };
    } catch (error) {
        console.error('Perplexity API error:', error);
        return { content: 'حدث خطأ أثناء البحث. يرجى المحاولة لاحقاً.', sources: [] };
    }
}

function parseFactCheckResponse(content: string, citations: string[]): PerplexityResponse {
    try {
        const jsonMatch = content.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
            const parsed = JSON.parse(jsonMatch[0]);
            return {
                verdict: parsed.verdict || 'غير مؤكد',
                confidenceScore: parsed.confidenceScore || 0.5,
                summary: parsed.summary || '',
                keyEntities: parsed.keyEntities || [],
                sources: citations.map((url, i) => ({ title: `مصدر ${i + 1}`, url, snippet: '' }))
            };
        }
    } catch (e) {
        // Parse error, return default
    }

    return {
        verdict: 'غير مؤكد',
        confidenceScore: 0.5,
        summary: content,
        keyEntities: [],
        sources: []
    };
}
