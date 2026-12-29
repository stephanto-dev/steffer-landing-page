"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { deleteSavedAttribution } from "@/lib/ads-tracking"
import {
  type CookieChoice,
  getCookieChoice,
  onOpenCookiePreferences,
  saveCookieChoice,
  useCookieChoice,
} from "@/lib/cookie-consent"
import { deleteCookiesWithoutConsent } from "@/lib/tracking-cookies"

const REFUSE_ALL: CookieChoice = { analytics: false, marketing: false }
const ACCEPT_ALL: CookieChoice = { analytics: true, marketing: true }

const CATEGORIES: { key: keyof CookieChoice; name: string; description: string }[] = [
  {
    key: "analytics",
    name: "Analytics",
    description: "Mostra quais páginas são vistas e liga a visita ao formulário que você enviou (HubSpot).",
  },
  {
    key: "marketing",
    name: "Marketing",
    description: "Mostra se um anúncio gerou um contato (Google Ads).",
  },
]

function applyCookieChoice(choice: CookieChoice) {
  const previous = getCookieChoice()
  saveCookieChoice(choice)

  if (!choice.marketing) deleteSavedAttribution()
  deleteCookiesWithoutConsent(choice)

  // A script that already ran cannot be unloaded, and going to another page of the
  // site does not reload the browser. So a change over running trackers reloads.
  const hadTrackers = previous !== null && (previous.analytics || previous.marketing)
  const hasChanged = previous?.analytics !== choice.analytics || previous?.marketing !== choice.marketing
  if (hadTrackers && hasChanged) window.location.reload()
}

/** Cookie notice: small card on the first visit, reopened by "Preferências de cookies" in the footer. */
export function CookieBanner() {
  const savedChoice = useCookieChoice()
  const [isEditing, setIsEditing] = useState(false)
  const [draft, setDraft] = useState<CookieChoice>(REFUSE_ALL)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const openerRef = useRef<HTMLElement | null>(null)

  const openPreferences = () => {
    openerRef.current = document.activeElement as HTMLElement | null
    setDraft(getCookieChoice() ?? REFUSE_ALL)
    setIsEditing(true)
  }

  const closePreferences = () => {
    setIsEditing(false)
    openerRef.current?.focus()
  }

  useEffect(() => onOpenCookiePreferences(openPreferences), [])

  useEffect(() => {
    if (isEditing) titleRef.current?.focus()
  }, [isEditing])

  const choose = (choice: CookieChoice) => {
    applyCookieChoice(choice)
    closePreferences()
  }

  const isAsking = savedChoice === null
  if (!isAsking && !isEditing) return null

  return (
    <section
      aria-label="Aviso de cookies"
      onKeyDown={(event) => {
        if (event.key === "Escape" && isEditing) closePreferences()
      }}
      className="fixed inset-x-3 bottom-3 z-40 rounded-card border border-border bg-card p-3 text-sm text-card-foreground shadow-xl sm:right-auto sm:bottom-6 sm:left-6 sm:w-[380px] sm:p-4 md:inset-x-0 md:bottom-0 md:w-auto md:rounded-none md:border-x-0 md:border-b-0 md:px-6 md:py-8 md:text-base motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:duration-200"
    >
      {isEditing ? (
        <div className="md:container-site">
          <div className="mb-2 flex items-center justify-between gap-2">
            <h2 ref={titleRef} tabIndex={-1} className="font-semibold outline-none">
              Preferências de cookies
            </h2>
            <button type="button" onClick={closePreferences} aria-label="Fechar sem salvar" className="p-1">
              <X size={16} aria-hidden="true" />
            </button>
          </div>
          <p className="mb-3 text-foreground/70">Os cookies essenciais ficam sempre ligados.</p>
          <div className="md:grid md:grid-cols-2 md:gap-8">
            {CATEGORIES.map(({ key, name, description }) => (
              <label key={key} className="mb-3 flex cursor-pointer items-start gap-3">
                <input
                  type="checkbox"
                  checked={draft[key]}
                  onChange={(event) => setDraft({ ...draft, [key]: event.target.checked })}
                  className="mt-0.5 size-4 shrink-0 accent-primary"
                />
                <span>
                  <span className="font-medium">{name}</span>
                  <span className="block text-foreground/70">{description}</span>
                </span>
              </label>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-2 md:ml-auto md:w-80">
            <ChoiceButton onClick={() => choose(REFUSE_ALL)}>Recusar</ChoiceButton>
            <ChoiceButton onClick={() => choose(draft)}>Salvar</ChoiceButton>
          </div>
        </div>
      ) : (
        <div className="md:container-site md:grid md:grid-cols-[1fr_20rem] md:items-center md:gap-x-8">
          <p>Nosso site usa cookies para melhorar a navegação e medir nossos anúncios.</p>
          <div className="mt-2 grid grid-cols-2 gap-2 sm:mt-3 md:row-span-2 md:mt-0">
            <ChoiceButton onClick={() => choose(REFUSE_ALL)}>Recusar</ChoiceButton>
            <ChoiceButton onClick={() => choose(ACCEPT_ALL)}>Aceitar</ChoiceButton>
          </div>
          <div className="mt-2 flex justify-center gap-4 text-xs text-foreground/70 md:mt-1 md:justify-start md:text-sm">
            <button type="button" onClick={openPreferences} className="underline hover:text-foreground">
              Preferências
            </button>
            <Link href="/politica-de-privacidade" className="underline hover:text-foreground">
              Política de privacidade
            </Link>
          </div>
        </div>
      )}
    </section>
  )
}

// One look for every choice: refusing must be as visible as accepting (ANPD cookie guide)
function ChoiceButton({ onClick, children }: { onClick: () => void; children: string }) {
  return (
    <Button
      type="button"
      variant="outline"
      onClick={onClick}
      className="border-primary/50 text-foreground hover:bg-primary/10 hover:text-foreground font-semibold md:h-11 md:text-base"
    >
      {children}
    </Button>
  )
}
