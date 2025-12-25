import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'

export const metadata: Metadata = {
    title: 'TruthScan - منصة التحقق من الأخبار',
    description: 'منصة ذكية للتحقق من الأخبار وكشف التضليل',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="ar" dir="rtl">
            <body className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
                <Navbar />
                <main>{children}</main>
            </body>
        </html>
    )
}
