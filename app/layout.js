import './globals.css'
import { Inter } from 'next/font/google'
import { Crimson_Text } from 'next/font/google'
import Navigation from '@/components/Navigation/Navigation'

const inter = Inter({
    subsets: ['latin'],
    variable: '--font-sans',
})

const crimsonText = Crimson_Text({
    subsets: ['latin'],
    weight: ['400', '600', '700'],
    variable: '--font-display',
})

export const metadata = {
    title: 'Kaffeine Academy - Your Coffee Education Hub',
    description: 'Explore the world of specialty coffee. Learn about varietals, origins, processing methods, and brewing techniques.',
    keywords: 'coffee, specialty coffee, coffee education, brewing, varietals, coffee origins',
}

export default function RootLayout({ children }) {
    return (
        <html lang="en" className={`${inter.variable} ${crimsonText.variable}`}>
            <head>
                <link rel="icon" href="/favicon.ico" />
            </head>
            <body>
                <Navigation />
                <main>{children}</main>
            </body>
        </html>
    )
}
