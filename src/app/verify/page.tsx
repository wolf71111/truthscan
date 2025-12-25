'use client';

import { useState } from 'react';
import { VerificationResult } from '@/types';

export default function VerifyPage() {
    const [claim, setClaim] = useState('');
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<VerificationResult | null>(null);
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!claim.trim() || loading) return;

        setLoading(true);
        setError('');
        setResult(null);

        try {
            const res = await fetch('/api/verify', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ claim: claim.trim() })
            });
            const data = await res.json();
            if (data.error) throw new Error(data.error);
            setResult(data);
        } catch (err: any) {
            setError(err.message || 'حدث خطأ');
        } finally {
            setLoading(false);
        }
    };

    const getVerdictStyle = (verdict: string) => {
        switch (verdict) {
            case 'صحيح': return { bg: 'from-green-500 to-emerald-600', icon: '✓' };
            case 'خاطئ': return { bg: 'from-red-500 to-rose-600', icon: '✕' };
            case 'مضلل': return { bg: 'from-orange-500 to-amber-600', icon: '⚠' };
            default: return { bg: 'from-gray-500 to-slate-600', icon: '?' };
        }
    };

    return (
        <div className="max-w-4xl mx-auto px-4 py-10">
            {/* Header */}
            <div className="text-center mb-10">
                <h1 className="text-3xl font-bold mb-2">التحقق السريع</h1>
                <p className="text-slate-400">أدخل الادعاء أو الخبر للتحقق من صحته</p>
            </div>

            {/* Input */}
            <form onSubmit={handleSubmit} className="mb-10">
                <textarea
                    value={claim}
                    onChange={(e) => setClaim(e.target.value)}
                    placeholder="أدخل الادعاء أو الخبر الذي تريد التحقق منه..."
                    className="w-full h-32 p-5 text-lg bg-slate-800/50 border border-slate-600 rounded-xl 
                     focus:outline-none focus:ring-2 focus:ring-primary-500 placeholder-slate-400 resize-none"
                    disabled={loading}
                />
                <button
                    type="submit"
                    disabled={!claim.trim() || loading}
                    className="mt-4 w-full py-4 text-xl font-bold rounded-xl bg-gradient-to-r from-primary-500 to-primary-600
                     hover:from-primary-600 hover:to-primary-700 disabled:from-slate-600 disabled:to-slate-700
                     disabled:cursor-not-allowed transition-all flex items-center justify-center gap-3"
                >
                    {loading ? (
                        <>
                            <svg className="animate-spin h-6 w-6" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                            </svg>
                            جاري التحقق...
                        </>
                    ) : (
                        <>
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                            تحقق الآن
                        </>
                    )}
                </button>
            </form>

            {/* Error */}
            {error && (
                <div className="p-5 bg-red-500/10 border border-red-500/30 rounded-xl text-center text-red-400 mb-8">
                    {error}
                </div>
            )}

            {/* Results */}
            {result && (
                <div className="space-y-6 animate-fade-in">
                    {/* Verdict Card */}
                    <div className={`p-8 rounded-2xl bg-gradient-to-r ${getVerdictStyle(result.analysis.finalVerdict).bg} shadow-xl`}>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center text-3xl">
                                    {getVerdictStyle(result.analysis.finalVerdict).icon}
                                </div>
                                <div>
                                    <h2 className="text-3xl font-bold">{result.analysis.finalVerdict}</h2>
                                    <p className="text-white/80">{result.analysis.verdictSource}</p>
                                </div>
                            </div>
                            <div className="text-left">
                                <div className="text-4xl font-bold">{Math.round(result.analysis.confidenceScore * 100)}%</div>
                                <p className="text-white/80">مستوى الثقة</p>
                            </div>
                        </div>
                    </div>

                    {/* Analysis */}
                    <div className="p-6 bg-slate-800/50 rounded-xl border border-slate-700">
                        <h3 className="text-xl font-bold mb-3">التحليل</h3>
                        <p className="text-slate-300 leading-relaxed">{result.analysis.summary}</p>
                        {result.analysis.keyEntities.length > 0 && (
                            <div className="mt-4 flex flex-wrap gap-2">
                                {result.analysis.keyEntities.map((entity, i) => (
                                    <span key={i} className="px-3 py-1 bg-primary-500/20 text-primary-300 rounded-full text-sm">
                                        {entity}
                                    </span>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Sources */}
                    {(result.evidence.officialReports.length > 0 || result.evidence.webSources.length > 0) && (
                        <div className="p-6 bg-slate-800/50 rounded-xl border border-slate-700">
                            <h3 className="text-xl font-bold mb-4">المصادر</h3>
                            <div className="grid gap-3 md:grid-cols-2">
                                {result.evidence.officialReports.map((report, i) => (
                                    <a key={i} href={report.url} target="_blank" rel="noopener noreferrer"
                                        className="p-4 bg-slate-700/50 rounded-lg hover:bg-slate-600/50 transition-colors">
                                        <div className="font-semibold text-green-400">{report.publisher}</div>
                                        <div className="text-sm text-slate-400">{report.rating}</div>
                                    </a>
                                ))}
                                {result.evidence.webSources.map((source, i) => (
                                    <a key={i} href={source.url} target="_blank" rel="noopener noreferrer"
                                        className="p-4 bg-slate-700/50 rounded-lg hover:bg-slate-600/50 transition-colors">
                                        <div className="font-semibold text-primary-400">{source.title}</div>
                                        <div className="text-xs text-slate-500 truncate">{source.url}</div>
                                    </a>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
