// Verification Types

export interface VerificationResult {
    meta: {
        query: string;
        timestamp: string;
    };
    analysis: {
        finalVerdict: 'صحيح' | 'خاطئ' | 'مضلل' | 'غير مؤكد';
        confidenceScore: number;
        verdictSource: string;
        summary: string;
        keyEntities: string[];
    };
    evidence: {
        officialReports: OfficialReport[];
        webSources: WebSource[];
    };
}

export interface OfficialReport {
    publisher: string;
    rating: string;
    url: string;
    title?: string;
}

export interface WebSource {
    title: string;
    url: string;
    snippet: string;
}

// Chat Types

export interface ChatMessage {
    role: 'user' | 'assistant';
    content: string;
    timestamp: string;
    sources?: WebSource[];
}

export interface PerplexityResponse {
    verdict: string;
    confidenceScore: number;
    summary: string;
    keyEntities: string[];
    sources: WebSource[];
}
