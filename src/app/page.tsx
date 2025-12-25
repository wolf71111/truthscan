import Link from 'next/link';

export default function Home() {
    return (
        <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4">
            <div className="text-center max-w-3xl">
                {/* Hero */}
                <div className="mb-12">
                    <div className="w-24 h-24 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-600 
                          flex items-center justify-center shadow-2xl shadow-primary-500/30">
                        <svg className="w-14 h-14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                    </div>
                    <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
                        TruthScan
                    </h1>
                    <p className="text-xl text-slate-400">
                        منصة ذكية للتحقق من الأخبار وكشف التضليل
                    </p>
                </div>

                {/* Features */}
                <div className="grid md:grid-cols-2 gap-6 mb-12">
                    {/* Quick Verify */}
                    <Link href="/verify"
                        className="group p-8 bg-slate-800/50 rounded-2xl border border-slate-700 
                       hover:border-primary-500/50 hover:bg-slate-700/50 transition-all text-right">
                        <div className="w-14 h-14 mb-4 rounded-xl bg-green-500/20 flex items-center justify-center
                            group-hover:bg-green-500/30 transition-colors">
                            <svg className="w-8 h-8 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                        </div>
                        <h2 className="text-2xl font-bold mb-2 group-hover:text-primary-400 transition-colors">
                            التحقق السريع
                        </h2>
                        <p className="text-slate-400">
                            أدخل ادعاء أو خبر واحصل على نتيجة فورية مع المصادر
                        </p>
                    </Link>

                    {/* Chat */}
                    <Link href="/chat"
                        className="group p-8 bg-slate-800/50 rounded-2xl border border-slate-700 
                       hover:border-primary-500/50 hover:bg-slate-700/50 transition-all text-right">
                        <div className="w-14 h-14 mb-4 rounded-xl bg-primary-500/20 flex items-center justify-center
                            group-hover:bg-primary-500/30 transition-colors">
                            <svg className="w-8 h-8 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                    d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                            </svg>
                        </div>
                        <h2 className="text-2xl font-bold mb-2 group-hover:text-primary-400 transition-colors">
                            المحقق الصحفي
                        </h2>
                        <p className="text-slate-400">
                            تحدث مع محقق صحفي ذكي للتحقق والاستفسار عن الأخبار
                        </p>
                    </Link>
                </div>

                {/* Footer Note */}
                <p className="text-slate-500 text-sm">
                    مشروع هاكاثون النزاهة الإعلامية © 2024
                </p>
            </div>
        </div>
    );
}
