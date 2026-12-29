import type React from "react"
import type { Metadata, Viewport } from "next"
import { Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { CONTACT } from "@/lib/constants"
import { CookieBanner } from "@/components/cookie-banner"
import { GoogleAdsTag } from "@/components/google-ads-tag"
import { HubSpotTracking } from "@/components/hubspot-tracking"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  metadataBase: new URL("https://www.steffer.com.br/"),
  title: "Steffer | Tecnologia sob medida para o seu negócio",
  description:
      "Consultoria e desenvolvimento de tecnologia sob medida. Automação, IA, sistemas e dados que se adaptam ao seu processo, não o contrário.",
  keywords: [
    "consultoria de IA",
    "automação de processos",
    "agentes de IA",
    "orquestração de processos",
    "GEO otimização",
    "dashboards inteligentes",
    "dados em tempo real",
    "eficiência como serviço",
    "pequenos empreendedores",
    "PMEs",
    "Brasil",
    "redução de custos",
    "produtividade escalável",
    "n8n",
    "Make.com",
    "automação WhatsApp",
    "atendimento automatizado",
    "RPA",
    "implementação de IA",
    "desenvolvimento de software",
    "sites institucionais",
    "dashboards de BI",
  ],
  authors: [{ name: "Steffer" }],
  creator: "Steffer",
  publisher: "Steffer",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://www.steffer.com.br",
    title: "Steffer | Tecnologia sob medida para o seu negócio",
    description:
      "Consultoria e desenvolvimento de tecnologia sob medida. Automação, IA, sistemas e dados que se adaptam ao seu processo, não o contrário.",
    siteName: "Steffer",
    images: [
      {
        url: "https://www.steffer.com.br/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Steffer - Consultoria de IA e Automação",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Steffer | Tecnologia sob medida para o seu negócio",
    description:
      "Consultoria e desenvolvimento de tecnologia sob medida. Automação, IA, sistemas e dados que se adaptam ao seu processo, não o contrário.",
    images: ["https://www.steffer.com.br/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  generator: "v0.app",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon.png", sizes: "48x48", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  // Só publica a meta tag quando o código do Search Console estiver configurado.
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } }
    : {}),
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#f6f8fa",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.className} font-sans antialiased`}>
        {/* First in the page, so keyboard and screen reader users find it right away */}
        <CookieBanner />
        {children}
        <Analytics />
        <GoogleAdsTag />
        <HubSpotTracking />
      </body>
    </html>
  )
}
