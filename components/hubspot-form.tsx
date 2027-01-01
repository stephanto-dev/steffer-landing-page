"use client"

import { useEffect, useRef } from "react"
import { trackLead } from "@/lib/ads-tracking"

type SubmissionValue = { name?: string; value?: string }

// Tenta achar o e-mail nos formatos que o HubSpot usa para avisar o envio.
function emailFrom(data: unknown): string | undefined {
  if (!data || typeof data !== "object") return undefined
  const d = data as { submissionValues?: Record<string, unknown> | SubmissionValue[]; data?: SubmissionValue[] }
  if (Array.isArray(d.data)) {
    const field = d.data.find((f) => f.name === "email")
    if (field?.value) return field.value
  }
  if (d.submissionValues && !Array.isArray(d.submissionValues)) {
    const value = d.submissionValues.email
    if (typeof value === "string") return value
  }
  return undefined
}

interface HubSpotFormProps {
  portalId: string
  formId: string
  region?: string
}

export function HubSpotForm({ portalId, formId, region = "na1" }: HubSpotFormProps) {
  const formRef = useRef<HTMLDivElement>(null)

  // Conversão do Google Ads quando o formulário é enviado com sucesso.
  // O HubSpot avisa por caminhos diferentes conforme a versão do formulário;
  // ouvimos todos e o trackLead conta uma vez só.
  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      const msg = event.data as { type?: string; eventName?: string; id?: string; data?: unknown } | null
      if (msg?.type === "hsFormCallback" && msg.eventName === "onFormSubmitted" && msg.id === formId) {
        trackLead(emailFrom(msg.data))
      }
    }
    const onNewFormSuccess = () => trackLead()
    window.addEventListener("message", onMessage)
    window.addEventListener("hs-form-event:on-submission:success", onNewFormSuccess)
    return () => {
      window.removeEventListener("message", onMessage)
      window.removeEventListener("hs-form-event:on-submission:success", onNewFormSuccess)
    }
  }, [formId])

  useEffect(() => {
    const container = formRef.current
    if (!container) return

    let script: HTMLScriptElement | undefined
    let style: HTMLStyleElement | undefined
    let loaded = false
    let active = true
    let observer: IntersectionObserver | undefined

    const createForm = () => {
      // @ts-ignore - HubSpot global object
      if (active && window.hbspt && formRef.current) {
        // @ts-ignore
        window.hbspt.forms.create({
          region: region,
          portalId: portalId,
          formId: formId,
          target: `#hubspot-form-${formId}`,
          onFormReady: () => {
            if (active) style = applyCustomStyling()
          },
          onFormSubmitted: (_form: unknown, data: unknown) => {
            trackLead(emailFrom(data))
          },
        })
      }
    }

    const loadForm = () => {
      if (loaded) return
      loaded = true
      observer?.disconnect()
      // Reuse the HubSpot API if it was loaded on an earlier mount.
      // @ts-ignore - HubSpot global object
      if (window.hbspt?.forms) {
        createForm()
        return
      }
      script = document.createElement("script")
      script.src = "//js.hsforms.net/forms/embed/v2.js"
      script.async = true
      script.charset = "utf-8"
      script.onload = createForm
      document.body.appendChild(script)
    }

    const target = container.closest("section#contato") || container
    const rect = target.getBoundingClientRect()
    if (!("IntersectionObserver" in window) || (rect.top <= window.innerHeight + 600 && rect.bottom >= -600)) {
      loadForm()
    } else {
      observer = new IntersectionObserver((entries) => {
        if (entries.some((entry) => entry.isIntersecting)) loadForm()
      }, { rootMargin: "600px" })
      observer.observe(target)
    }

    return () => {
      active = false
      observer?.disconnect()
      if (script) {
        script.onload = null
        script.remove()
      }
      style?.remove()
      container.replaceChildren()
    }
  }, [portalId, formId, region])

  const applyCustomStyling = () => {
    // Add custom CSS for HubSpot form
    const style = document.createElement("style")
    style.textContent = `
      .hs-form-frame {
        font-family: 'Inter', sans-serif !important;
      }

      .hs-form input[type="text"],
      .hs-form input[type="email"],
      .hs-form input[type="tel"],
      .hs-form textarea,
      .hs-form select {
        background-color: var(--background) !important;
        border: 1px solid var(--border) !important;
        color: var(--foreground) !important;
        border-radius: 8px !important;
        padding: 12px 16px !important;
        font-size: 16px !important;
        transition: all 0.3s ease !important;
        width: 100% !important;
      }

      .hs-form input:focus,
      .hs-form textarea:focus,
      .hs-form select:focus {
        border-color: var(--primary) !important;
        outline: none !important;
        box-shadow: 0 0 0 3px rgba(11, 203, 191, 0.15) !important;
      }

      .hs-form label {
        color: var(--foreground) !important;
        opacity: 0.8 !important;
        font-size: 14px !important;
        font-weight: 500 !important;
        margin-bottom: 8px !important;
        display: block !important;
      }

      .hs-button {
        background-color: var(--primary) !important;
        color: var(--primary-foreground) !important;
        border: none !important;
        border-radius: 8px !important;
        padding: 14px 32px !important;
        font-size: 16px !important;
        font-weight: 600 !important;
        cursor: pointer !important;
        transition: all 0.3s ease !important;
        box-shadow: 0 8px 24px -6px rgba(11, 203, 191, 0.35) !important;
        width: 100% !important;
      }

      .hs-button:hover {
        transform: translateY(-2px) !important;
        box-shadow: 0 12px 32px -6px rgba(11, 203, 191, 0.45) !important;
      }

      .hs-error-msg {
        color: var(--destructive) !important;
        font-size: 13px !important;
        margin-top: 4px !important;
      }

      .hs-form-required {
        color: var(--primary) !important;
      }

      .hs-form fieldset {
        max-width: 100% !important;
      }

      .hs-form .hs-input {
        width: 100% !important;
      }

      .hs-form .hs-field-desc {
        color: var(--muted-foreground) !important;
        font-size: 13px !important;
      }

      .submitted-message {
        color: var(--primary) !important;
        font-size: 18px !important;
        text-align: center !important;
        padding: 40px 20px !important;
      }
    `
    document.head.appendChild(style)
    return style
  }

  return (
    <div ref={formRef} id={`hubspot-form-${formId}`} className="hubspot-form-container min-h-[845px] md:min-h-[737px]">
      {/* HubSpot form will be injected here */}
    </div>
  )
}
