import type React from "react"
import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { LanguageProvider } from "@/lib/language-context"
import { Toaster } from "@/components/ui/toaster"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "النجم الساحلي | Étoile du Sahel",
  description: "التطبيق الرسمي للنجم الرياضي الساحلي - مباريات مباشرة، محتوى حصري، ومجتمع المشجعين",
    generator: 'v0.app'
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#c8102e",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body className="font-sans">
        <LanguageProvider>
          <div className="relative min-h-screen bg-background">{children}</div>
        </LanguageProvider>
        <Toaster />
        <Analytics />
      </body>
    </html>
  )
}
