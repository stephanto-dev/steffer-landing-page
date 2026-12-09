"use client"

import Script from "next/script"
import { useEffect } from "react"
import {
  GOOGLE_ADS_ID,
  WHATSAPP_ADS_MESSAGE,
  cameFromGoogleAds,
  captureAttribution,
  trackWhatsappClick,
} from "@/lib/ads-tracking"

function isWhatsappLink(href: string) {
  return /^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)
}

export function GoogleAdsTag() {
  useEffect(() => {
    captureAttribution()

    // Um listener só para todos os links de WhatsApp do site.
    const onClick = (event: MouseEvent) => {
      const link = (event.target as HTMLElement | null)?.closest?.("a")
      if (!link || !isWhatsappLink(link.href)) return
      trackWhatsappClick()
      // Quem veio do anúncio chega no WhatsApp com uma mensagem marcada,
      // assim dá para saber que o contato veio do Google.
      if (cameFromGoogleAds()) {
        const url = new URL(link.href)
        if (!url.searchParams.get("text")) {
          url.searchParams.set("text", WHATSAPP_ADS_MESSAGE)
          link.href = url.toString()
        }
      }
    }
    document.addEventListener("click", onClick, { capture: true })
    return () => document.removeEventListener("click", onClick, { capture: true })
  }, [])

  if (!GOOGLE_ADS_ID) return null

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}`} strategy="afterInteractive" />
      <Script id="google-ads-gtag" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GOOGLE_ADS_ID}');`}
      </Script>
    </>
  )
}
