import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { Suspense } from "react"
import PageLoader from "@/components/PageLoader"

export const metadata = {
  title: "Humaira Sultana - AI-Powered Full Stack Engineer",
  description:
    "Portfolio of Humaira Sultana - AI-Powered Full Stack Engineer building scalable web & mobile solutions with React, Next.js, React Native, Node.js and AWS.",
  keywords: "Full Stack Developer, AI Engineer, React, Next.js, React Native, Node.js, MongoDB, AWS, Docker",
  authors: [{ name: "Humaira Sultana" }],
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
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
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable} scroll-smooth`}>
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.0.1/css/all.min.css"
          integrity="sha512-2SwdPD6INVrV/lHTZbO2nodKhrnDdJK9/kg2XD1r9uGqPo1cUbujc+IYdlYdEErWNu69gVcYgdxlmVmzTWnetw=="
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#060b14" />
        <link rel="icon" href="/favicon.png" type="image/png" />
        <link rel="shortcut icon" href="/favicon.png" type="image/png" />
      </head>
      <body className="font-sans antialiased" style={{ background: '#060b14', color: '#e8f4f8' }}>
        <PageLoader />
        <Suspense fallback={null}>
          {children}
        </Suspense>
        <Analytics />
      </body>
    </html>
  )
}
