import type { CookieChoice } from "@/lib/cookie-consent"

const HUBSPOT_COOKIES = ["__hstc", "hubspotutk", "__hssc", "__hssrc"]
/** Google Ads conversion cookies all start like this: _gcl_au, _gcl_aw, _gcl_gb... */
const GOOGLE_ADS_PREFIX = "_gcl_"

function deleteCookie(name: string) {
  const expired = `${name}=; Max-Age=0; path=/`
  document.cookie = expired
  // A cookie is only deleted with the exact domain it was created with, and the
  // trackers use the parent one (.steffer.com.br), so try every level.
  const labels = window.location.hostname.split(".")
  for (let i = 0; i < labels.length - 1; i++) {
    document.cookie = `${expired}; domain=.${labels.slice(i).join(".")}`
  }
}

/**
 * Deletes the tracking cookies of every category the visitor did not accept.
 *
 * Goes by name because visitors from before the banner still have HubSpot and Google
 * cookies, and when they refuse, no tracker is loaded that could delete its own.
 */
export function deleteCookiesWithoutConsent(choice: CookieChoice) {
  const names = document.cookie.split("; ").map((cookie) => cookie.split("=")[0])

  if (!choice.analytics) {
    // While its script is running, HubSpot also has to be told, or it writes them again
    const hubspotQueue = (window as unknown as { _hsp?: unknown[] })._hsp
    hubspotQueue?.push(["revokeCookieConsent"])
    names.filter((name) => HUBSPOT_COOKIES.includes(name)).forEach(deleteCookie)
  }

  if (!choice.marketing) {
    names.filter((name) => name.startsWith(GOOGLE_ADS_PREFIX)).forEach(deleteCookie)
    try {
      localStorage.removeItem("_gcl_ls")
    } catch {
      // Blocked storage: there was nothing saved either.
    }
  }
}
