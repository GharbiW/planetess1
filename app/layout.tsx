import type React from "react"
import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics as VercelAnalytics } from "@vercel/analytics/next"
import { Analytics } from "@/components/analytics"
import { LanguageProvider } from "@/lib/language-context"
import { ThemeProvider } from "@/lib/theme-context"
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
    <html lang="ar" dir="rtl" suppressHydrationWarning className="light">
      <body className="font-sans">
        <ThemeProvider>
          <LanguageProvider>
            <div id="app-container" className="relative min-h-screen bg-background overflow-hidden">{children}</div>
          </LanguageProvider>
          <Toaster />
        </ThemeProvider>
        <VercelAnalytics />
        <Analytics />
      </body>
    </html>
  )
}
