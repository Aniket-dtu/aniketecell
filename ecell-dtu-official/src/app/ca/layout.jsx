import { Inter } from 'next/font/google';
import { SpeedInsights } from '@vercel/speed-insights/next';
import Navbar from '@/components/Navbar';
const inter = Inter({ subsets: ['latin'] });

export const metadata = {
    title: 'E-Cell DTU',
    description: 'Entrepreneurship Cell, DTU is an initiative to empower the youth of the nation to spur the hidden entrepreneur in them.',
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <head>
                <title>{metadata.title}</title>
                <meta name="description" content={metadata.description} />
            </head>
            <body className={inter.className}>
                <Navbar />
                <main>{children}</main>
                <SpeedInsights />
            </body>
        </html>
    );
}
