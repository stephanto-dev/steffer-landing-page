import { useMemo, useSyncExternalStore } from "react"
import { PRIVACY_POLICY_VERSION } from "@/lib/constants"

const STORAGE_KEY = "steffer_cookie_consent"
const CONSENT_VALIDITY_MONTHS = 6
const OPEN_PREFERENCES_EVENT = "steffer:open-cookie-preferences"

/** Optional cookie categories. Essential ones are always on, so they are not a choice. */
export type CookieChoice = {
  /** HubSpot visit tracking */
  analytics: boolean
  /** Google Ads, HubSpot's ads pixel and the campaign the visit came from */
  marketing: boolean
}

type StoredConsent = CookieChoice & {
  version: string
  /** ISO date of the choice */
  savedAt: string
}

const listeners = new Set<() => void>()

// Keeps the choice for the current page when the browser blocks localStorage.
let unsavedConsent: string | null = null

function readStorage(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY) ?? unsavedConsent
  } catch {
    return unsavedConsent
  }
}

function isStillValid(consent: StoredConsent): boolean {
  const expiresAt = new Date(consent.savedAt)
  expiresAt.setMonth(expiresAt.getMonth() + CONSENT_VALIDITY_MONTHS)
  // A broken savedAt gives an invalid date, and this comparison is then false
  return consent.version === PRIVACY_POLICY_VERSION && new Date() < expiresAt
}

/** The visitor's current choice, or null when we have to ask (never chose, expired or old policy). */
export function getCookieChoice(): CookieChoice | null {
  try {
    const consent: StoredConsent | null = JSON.parse(readStorage() ?? "null")
    if (!consent || !isStillValid(consent)) return null
    return { analytics: consent.analytics === true, marketing: consent.marketing === true }
  } catch {
    return null
  }
}

export function hasMarketingConsent(): boolean {
  return getCookieChoice()?.marketing ?? false
}

export function saveCookieChoice(choice: CookieChoice) {
  const consent: StoredConsent = {
    ...choice,
    version: PRIVACY_POLICY_VERSION,
    savedAt: new Date().toISOString(),
  }
  unsavedConsent = JSON.stringify(consent)
  try {
    localStorage.setItem(STORAGE_KEY, unsavedConsent)
  } catch {
    // Blocked storage: the choice lasts until the page is closed.
  }
  listeners.forEach((notify) => notify())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

/**
 * The visitor's choice, kept up to date. `undefined` while the server HTML is on
 * screen (the choice lives in the browser), `null` when there is no valid choice.
 */
export function useCookieChoice(): CookieChoice | null | undefined {
  // As text, because React compares snapshots by identity and a new object is always different
  const snapshot = useSyncExternalStore(
    subscribe,
    () => JSON.stringify(getCookieChoice()),
    () => undefined,
  )
  return useMemo(() => (snapshot === undefined ? undefined : JSON.parse(snapshot)), [snapshot])
}

export function openCookiePreferences() {
  window.dispatchEvent(new Event(OPEN_PREFERENCES_EVENT))
}

export function onOpenCookiePreferences(listener: () => void) {
  window.addEventListener(OPEN_PREFERENCES_EVENT, listener)
  return () => window.removeEventListener(OPEN_PREFERENCES_EVENT, listener)
}
