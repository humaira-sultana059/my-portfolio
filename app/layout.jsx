import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { DM_Sans } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { Suspense } from "react"
import PageLoader from "@/components/PageLoader"


// Font for the hero name
const nameFont = DM_Sans({ subsets: ["latin"], weight: ["700"], variable: "--font-name", display: "swap" })

export const metadata = {
  // absolute base for share images (otherwise they'd point at localhost)
  metadataBase: new URL("https://humaira-portfolio.vercel.app"),
  title: "Humaira Sultana - AI-Powered Full Stack Engineer",
  description:
    "Portfolio of Humaira Sultana - AI-Powered Full Stack Engineer building scalable web & mobile solutions with React, Next.js, React Native, Node.js and AWS.",
  keywords: "Full Stack Developer, AI Engineer, React, Next.js, React Native, Node.js, MongoDB, AWS, Docker",
  authors: [{ name: "Humaira Sultana" }],
  openGraph: {
    title: "Humaira Sultana - AI-Powered Full Stack Engineer",
    description: "Explore my portfolio showcasing scalable full-stack web & mobile applications with AI integration.",
    type: "website",
    images: ["/logo.png"],
  },
  generator: "v0.app",
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable} ${nameFont.variable} scroll-smooth`}>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0b0b0d" />
      </head>
      <body className="font-sans antialiased bg-page text-white">
        <PageLoader />
        <Suspense fallback={null}>
          {children}
        </Suspense>
        <Analytics />
      </body>
    </html>
  )
}
