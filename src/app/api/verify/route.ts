import { NextRequest, NextResponse } from 'next/server';
import { searchForFactCheck } from '@/lib/perplexity';

const GOOGLE_API_URL = 'https://factchecktools.googleapis.com/v1alpha1/claims:search';

export async function POST(request: NextRequest) {
    try {
        const { claim } = await request.json();

        if (!claim || claim.trim().length === 0) {
            return NextResponse.json({ error: 'يرجى إدخال ادعاء' }, { status: 400 });
        }

        // Check Google Fact Check first
        let googleResults: any[] = [];
        const googleKey = process.env.GOOGLE_FACT_CHECK_API_KEY;

        if (googleKey && googleKey !== 'your_google_api_key_here') {
            try {
                const googleRes = await fetch(`${GOOGLE_API_URL}?key=${googleKey}&query=${encodeURIComponent(claim)}&languageCode=ar`);
                if (googleRes.ok) {
                    const data = await googleRes.json();
                    googleResults = (data.claims || []).map((item: any) => ({
                        publisher: item.claimReview?.[0]?.publisher?.name || 'Unknown',
                        rating: item.claimReview?.[0]?.textualRating || 'Unknown',
                        url: item.claimReview?.[0]?.url || '',
                        title: item.text || ''
                    }));
                }
            } catch (e) {
                console.log('Google API error:', e);
            }
        }

        // Analyze with Perplexity
        const perplexityResult = await searchForFactCheck(claim);

        // Build response
        let finalVerdict = 'غير مؤكد';
        let confidenceScore = 0.5;
        let verdictSource = 'تحليل الذكاء الاصطناعي';
        let summary = 'لم نتمكن من التحقق من هذا الادعاء.';
        let keyEntities: string[] = [];

        if (googleResults.length > 0) {
            const rating = googleResults[0].rating.toLowerCase();
            if (rating.includes('true') || rating.includes('صحيح')) finalVerdict = 'صحيح';
            else if (rating.includes('false') || rating.includes('خاطئ')) finalVerdict = 'خاطئ';
            else if (rating.includes('misleading') || rating.includes('مضلل')) finalVerdict = 'مضلل';

            confidenceScore = 0.95;
            verdictSource = 'تقرير تحقق رسمي';
            summary = `تم التحقق رسمياً بواسطة ${googleResults[0].publisher}. `;
            if (perplexityResult) summary += perplexityResult.summary;
        } else if (perplexityResult) {
            finalVerdict = perplexityResult.verdict;
            confidenceScore = perplexityResult.confidenceScore;
            summary = perplexityResult.summary;
            keyEntities = perplexityResult.keyEntities;
        }

        return NextResponse.json({
            meta: { query: claim, timestamp: new Date().toISOString() },
            analysis: { finalVerdict, confidenceScore, verdictSource, summary, keyEntities },
            evidence: {
                officialReports: googleResults,
                webSources: perplexityResult?.sources || []
            }
        });

    } catch (error) {
        console.error('Error:', error);
        return NextResponse.json({ error: 'حدث خطأ' }, { status: 500 });
    }
}
