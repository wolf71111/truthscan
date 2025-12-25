import { NextRequest, NextResponse } from 'next/server';
import { searchWithContext } from '@/lib/perplexity';

export async function POST(request: NextRequest) {
    try {
        const { messages } = await request.json();

        if (!messages || !Array.isArray(messages) || messages.length === 0) {
            return NextResponse.json({ error: 'يرجى إدخال رسالة' }, { status: 400 });
        }

        // Get response from Perplexity with context
        const result = await searchWithContext(messages);

        return NextResponse.json({
            content: result.content,
            sources: result.sources
        });

    } catch (error) {
        console.error('Chat API error:', error);
        return NextResponse.json({
            content: 'حدث خطأ أثناء المعالجة. يرجى المحاولة مرة أخرى.',
            sources: []
        }, { status: 500 });
    }
}
