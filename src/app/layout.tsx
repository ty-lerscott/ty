import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono, EB_Garamond } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })
const _ebGaramond = EB_Garamond({
  subsets: ["latin"],
  variable: "--font-serif",
})

export const metadata: Metadata = {
  title: "Tyler Scott Williams — Philosopher-Artist",
  description: "A living portfolio exploring ontology, dimensionality, and the interplay between void and emergence.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={_ebGaramond.variable}>
      <body className={`font-sans antialiased`} style={{ backgroundColor: "#0d0d0d", color: "#f5f5f0" }}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}