import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Providers } from "./providers"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Challenger - Polymarket, but personal",
  description: "Challenge friends, wallets, or influencers on any prediction with real money",
  viewport: "width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no",
  themeColor: "#667eea",
  openGraph: {
    title: "Challenger - Polymarket, but personal",
    description: "Challenge friends, wallets, or influencers on any prediction with real money",
    type: "website",
    siteName: "Challenger",
  },
  twitter: {
    card: "summary_large_image",
    title: "Challenger - Polymarket, but personal",
    description: "Challenge friends, wallets, or influencers on any prediction with real money",
    creator: "@challengerbot",
  },
  // X Mini-App specific meta tags
  other: {
    "twitter:app:name:iphone": "Challenger",
    "twitter:app:name:ipad": "Challenger",
    "twitter:app:name:googleplay": "Challenger",
    "mobile-web-app-capable": "yes",
    "apple-mobile-web-app-capable": "yes",
    "apple-mobile-web-app-status-bar-style": "black-translucent",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}

