"use client"

import Script from "next/script"
import { useEffect } from "react"
import {
  GOOGLE_ADS_ID,
  WHATSAPP_ADS_MESSAGE,
  cameFromGoogleAds,
  captureAttribution,
  restoreAttributionInUrl,
  saveAttribution,
  trackWhatsappClick,
} from "@/lib/ads-tracking"
import { useCookieChoice } from "@/lib/cookie-consent"

function isWhatsappLink(href: string) {
  return /^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)
}

/**
 * Tag do Google Ads, baixada só depois do aceite de Marketing no aviso de cookies.
 *
 * O Consent Mode v2 é o jeito de o Google saber o que a pessoa aceitou: tudo começa
 * em "denied" e só o que foi aceito passa para "granted". Precisa vir antes do `config`.
 */
export function GoogleAdsTag() {
  const choice = useCookieChoice()
  const hasMarketing = choice?.marketing ?? false

  useEffect(() => {
    captureAttribution()
  }, [])

  useEffect(() => {
    if (!hasMarketing) return
    saveAttribution()
    restoreAttributionInUrl()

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
  }, [hasMarketing])

  if (!GOOGLE_ADS_ID || !choice?.marketing) return null

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}`} strategy="afterInteractive" />
      <Script id="google-ads-gtag" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied' });
gtag('consent', 'update', { ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'granted', analytics_storage: '${choice.analytics ? "granted" : "denied"}' });
gtag('js', new Date());
gtag('config', '${GOOGLE_ADS_ID}');`}
      </Script>
    </>
  )
}
