import './globals.css'
import { Inter, Plus_Jakarta_Sans } from 'next/font/google'
import { SpeedInsights } from "@vercel/speed-insights/next"

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
})

export const metadata = {
  title: 'E-Cell DTU | Fostering the Spirit of Entrepreneurship',
  description: 'Entrepreneurship Cell, Delhi Technological University - Fostering innovation, accelerating student startups, and building a world-class venture ecosystem.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${plusJakartaSans.variable} dark`}>
      <body className={`${plusJakartaSans.className} bg-[#030305] text-[#F5F5F7] antialiased selection:bg-indigo-500/30 selection:text-white overflow-x-hidden`}>
        {children}
        <SpeedInsights />
      </body>
    </html>
  )
}
