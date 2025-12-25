'use client';

import { useState, useRef, useEffect } from 'react';
import { ChatMessage, WebSource } from '@/types';

export default function ChatPage() {
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || loading) return;

        const userMessage: ChatMessage = {
            role: 'user',
            content: input.trim(),
            timestamp: new Date().toISOString()
        };

        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setLoading(true);

        try {
            const res = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    messages: [...messages, userMessage].map(m => ({
                        role: m.role,
                        content: m.content
                    }))
                })
            });

            const data = await res.json();

            const assistantMessage: ChatMessage = {
                role: 'assistant',
                content: data.content || 'عذراً، لم أتمكن من معالجة طلبك.',
                timestamp: new Date().toISOString(),
                sources: data.sources
            };

            setMessages(prev => [...prev, assistantMessage]);
        } catch (error) {
            const errorMessage: ChatMessage = {
                role: 'assistant',
                content: 'حدث خطأ أثناء المعالجة. يرجى المحاولة مرة أخرى.',
                timestamp: new Date().toISOString()
            };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col h-[calc(100vh-4rem)]">
            {/* Chat Header */}
            <div className="p-4 border-b border-slate-700/50 bg-slate-800/30">
                <div className="max-w-3xl mx-auto flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary-500/20 flex items-center justify-center">
                        <svg className="w-6 h-6 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                        </svg>
                    </div>
                    <div>
                        <h1 className="font-bold">المحقق الصحفي</h1>
                        <p className="text-sm text-slate-400">اسأل عن أي خبر أو ادعاء</p>
                    </div>
                </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4">
                <div className="max-w-3xl mx-auto space-y-4">
                    {messages.length === 0 && (
                        <div className="text-center py-20">
                            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-slate-800 flex items-center justify-center">
                                <svg className="w-8 h-8 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                                        d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <h2 className="text-xl font-semibold text-slate-400 mb-2">ابدأ المحادثة</h2>
                            <p className="text-slate-500 mb-6">اسأل عن خبر أو ادعاء للتحقق منه</p>
                            <div className="flex flex-wrap justify-center gap-2">
                                {['هل صحيح أن...؟', 'ما حقيقة خبر...؟', 'أريد التحقق من...'].map((hint, i) => (
                                    <button
                                        key={i}
                                        onClick={() => setInput(hint)}
                                        className="px-4 py-2 bg-slate-800 rounded-full text-sm text-slate-400 hover:bg-slate-700 transition-colors"
                                    >
                                        {hint}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {messages.map((message, i) => (
                        <div key={i} className={`flex ${message.role === 'user' ? 'justify-start' : 'justify-end'}`}>
                            <div className={`max-w-[80%] p-4 rounded-2xl ${message.role === 'user'
                                    ? 'bg-primary-500/20 rounded-tr-sm'
                                    : 'bg-slate-800 rounded-tl-sm'
                                }`}>
                                <p className="text-white leading-relaxed whitespace-pre-wrap">{message.content}</p>

                                {/* Sources */}
                                {message.sources && message.sources.length > 0 && (
                                    <div className="mt-3 pt-3 border-t border-slate-700">
                                        <p className="text-xs text-slate-400 mb-2">المصادر:</p>
                                        <div className="flex flex-wrap gap-2">
                                            {message.sources.map((source, j) => (
                                                <a
                                                    key={j}
                                                    href={source.url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="text-xs px-2 py-1 bg-slate-700 rounded text-primary-400 hover:bg-slate-600 transition-colors"
                                                >
                                                    {source.title}
                                                </a>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                <p className="text-xs text-slate-500 mt-2">
                                    {new Date(message.timestamp).toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' })}
                                </p>
                            </div>
                        </div>
                    ))}

                    {loading && (
                        <div className="flex justify-end">
                            <div className="bg-slate-800 rounded-2xl rounded-tl-sm p-4">
                                <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 bg-primary-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                                    <div className="w-2 h-2 bg-primary-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                                    <div className="w-2 h-2 bg-primary-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                                </div>
                            </div>
                        </div>
                    )}

                    <div ref={messagesEndRef} />
                </div>
            </div>

            {/* Input */}
            <div className="p-4 border-t border-slate-700/50 bg-slate-800/30">
                <form onSubmit={handleSubmit} className="max-w-3xl mx-auto flex gap-3">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="اكتب سؤالك هنا..."
                        className="flex-1 px-5 py-3 bg-slate-800 border border-slate-600 rounded-xl
                       focus:outline-none focus:ring-2 focus:ring-primary-500 placeholder-slate-400"
                        disabled={loading}
                    />
                    <button
                        type="submit"
                        disabled={!input.trim() || loading}
                        className="px-6 py-3 bg-primary-500 hover:bg-primary-600 disabled:bg-slate-600 
                       rounded-xl transition-colors disabled:cursor-not-allowed"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                        </svg>
                    </button>
                </form>
            </div>
        </div>
    );
}
