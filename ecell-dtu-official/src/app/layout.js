import './globals.css'
import { SpeedInsights } from "@vercel/speed-insights/next"
import SummitBackdrop from "@/components/SummitBackdrop"

export const metadata = {
  title: "E-Cell | Fostering the Spirit of Entrepreneurship",
  description:
    "Entrepreneurship Cell — fostering innovation, accelerating student startups, and building a world-class venture ecosystem.",
  openGraph: {
    title: "E-Cell | Fostering the Spirit of Entrepreneurship",
    description:
      "Empowering the next generation of founders, disruptors, and visionary leaders. E-Summit '27 — Where the Known Ends, 5–7 February.",
    type: "website",
  },
}

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#071426",
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark overflow-x-clip">
      <body className="bg-[#071426] text-[#F4F8FB] font-inter antialiased selection:bg-[#F4BD43]/30 selection:text-[#F4F8FB] overflow-x-clip relative min-h-screen">
        <SummitBackdrop />
        <div className="relative z-0 min-h-screen flex flex-col">
          {children}
        </div>
        <SpeedInsights />
      </body>
    </html>
  )
}
