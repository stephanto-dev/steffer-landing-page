// Rastreamento de conversões do Google Ads.
// Tudo aqui é desligado enquanto NEXT_PUBLIC_GOOGLE_ADS_ID não estiver definido,
// então o site funciona igual sem a conta configurada.
// Nada é enviado nem gravado no navegador sem o aceite de Marketing no aviso de cookies.

import { hasMarketingConsent } from "@/lib/cookie-consent"

export const GOOGLE_ADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || ""
const LEAD_LABEL = process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL || ""
const WHATSAPP_LABEL = process.env.NEXT_PUBLIC_GOOGLE_ADS_WHATSAPP_LABEL || ""

const ATTRIBUTION_KEY = "steffer_attribution"
const ATTRIBUTION_PARAMS = ["gclid", "gbraid", "wbraid", "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"]

type Gtag = (...args: unknown[]) => void

function gtag(...args: unknown[]) {
  if (typeof window === "undefined") return
  const fn = (window as unknown as { gtag?: Gtag }).gtag
  if (fn) fn(...args)
}

function pushDataLayer(event: Record<string, unknown>) {
  if (typeof window === "undefined") return
  const w = window as unknown as { dataLayer?: unknown[] }
  w.dataLayer = w.dataLayer || []
  w.dataLayer.push(event)
}

// Origem da visita atual. Fica só na memória da página até a pessoa aceitar Marketing.
let visitAttribution: Record<string, string> = {}

/** Lê gclid e UTMs do link de entrada, para saber depois que o contato veio do anúncio. */
export function captureAttribution() {
  const params = new URLSearchParams(window.location.search)
  const found: Record<string, string> = {}
  for (const key of ATTRIBUTION_PARAMS) {
    const value = params.get(key)
    if (value) found[key] = value
  }
  if (Object.keys(found).length > 0) visitAttribution = found
}

/** Grava a origem da visita no sessionStorage. Chame só depois do aceite de Marketing. */
export function saveAttribution() {
  if (Object.keys(visitAttribution).length === 0) return
  try {
    sessionStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(visitAttribution))
  } catch {
    // sessionStorage pode estar bloqueado; o rastreamento é opcional.
  }
}

export function deleteSavedAttribution() {
  try {
    sessionStorage.removeItem(ATTRIBUTION_KEY)
  } catch {
    // Bloqueado: também não havia nada gravado.
  }
}

export function getAttribution(): Record<string, string> {
  if (Object.keys(visitAttribution).length > 0) return visitAttribution
  try {
    return JSON.parse(sessionStorage.getItem(ATTRIBUTION_KEY) || "{}")
  } catch {
    return {}
  }
}

export function cameFromGoogleAds(): boolean {
  const a = getAttribution()
  return Boolean(a.gclid || a.gbraid || a.wbraid || a.utm_source === "google")
}

/**
 * Devolve à barra de endereço o gclid e as UTMs da chegada.
 *
 * O gtag procura o gclid na URL real da página quando carrega (passar por `page_location`
 * no config não basta). Quem troca de página antes de aceitar os cookies já perdeu esse
 * código, e sem isto a conversão não seria ligada ao anúncio.
 */
export function restoreAttributionInUrl() {
  const url = new URL(window.location.href)
  for (const [key, value] of Object.entries(getAttribution())) url.searchParams.set(key, value)
  if (url.href !== window.location.href) window.history.replaceState(null, "", url)
}

let lastLeadAt = 0

/** Conversão principal: formulário do diagnóstico enviado com sucesso. */
export function trackLead(email?: string) {
  if (!hasMarketingConsent()) return
  // O HubSpot pode avisar o envio por mais de um caminho; conta uma vez só.
  const now = Date.now()
  if (now - lastLeadAt < 5000) return
  lastLeadAt = now

  pushDataLayer({ event: "lead_form_submit", ...getAttribution() })
  if (!GOOGLE_ADS_ID || !LEAD_LABEL) return
  if (email) {
    // Conversões otimizadas: o gtag criptografa (SHA-256) antes de enviar ao Google.
    gtag("set", "user_data", { email: email.trim().toLowerCase() })
  }
  gtag("event", "conversion", { send_to: `${GOOGLE_ADS_ID}/${LEAD_LABEL}` })
}

/** Conversão secundária: clique em um link do WhatsApp. */
export function trackWhatsappClick() {
  if (!hasMarketingConsent()) return
  pushDataLayer({ event: "whatsapp_click", ...getAttribution() })
  if (!GOOGLE_ADS_ID || !WHATSAPP_LABEL) return
  gtag("event", "conversion", { send_to: `${GOOGLE_ADS_ID}/${WHATSAPP_LABEL}` })
}

export const WHATSAPP_ADS_MESSAGE = "Olá! Vim pelo Google e quero saber sobre o diagnóstico gratuito. [G-ADS]"
