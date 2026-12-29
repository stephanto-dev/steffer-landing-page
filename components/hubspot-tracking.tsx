"use client"

import Script from "next/script"
import { useCookieChoice } from "@/lib/cookie-consent"

const HUBSPOT_TRACKING_SRC = "https://js.hs-scripts.com/50634073.js"

/**
 * HubSpot tracking code, loaded only after the visitor accepts Analytics.
 *
 * The same script also brings HubSpot's ads pixel. With HubSpot's own banner turned
 * off it assumes everything was accepted, so we tell it what the visitor chose.
 */
export function HubSpotTracking() {
  const choice = useCookieChoice()
  if (!choice?.analytics) return null

  return (
    <>
      <Script id="hubspot-consent" strategy="afterInteractive">
        {`window.disableHubSpotCookieBanner = true;
window._hsp = window._hsp || [];
window._hsp.push(['setHubSpotConsent', { analytics: true, advertisement: ${choice.marketing}, functionality: false }]);`}
      </Script>
      <Script id="hs-script-loader" src={HUBSPOT_TRACKING_SRC} strategy="afterInteractive" />
    </>
  )
}
