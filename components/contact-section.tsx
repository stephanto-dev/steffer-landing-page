"use client"
import Link from "next/link"
import { HubSpotForm } from "./hubspot-form"

export function ContactSection() {
  const HUBSPOT_PORTAL_ID = process.env.NEXT_PUBLIC_HUBSPOT_PORTAL_ID || ""
  const HUBSPOT_FORM_ID = process.env.NEXT_PUBLIC_HUBSPOT_FORM_ID || ""

  return (
    <>
      <span id="forms" className="sr-only" />
      <section id="contato" className="section-y bg-card/50">
        <div className="container-site">
          <div className="section-header">
            <h2 className="section-title">Entre em contato</h2>
            <p className="section-subtitle">
              Preencha o formulário abaixo e nossa equipe entrará em contato em até 24 horas
            </p>
          </div>

          {/* Narrower on purpose: a form reads better at ~768px */}
          <div className="max-w-3xl mx-auto border border-border rounded-card p-8 md:p-12 shadow-xl bg-card">
            {HUBSPOT_PORTAL_ID && HUBSPOT_FORM_ID ? (
              <HubSpotForm portalId={HUBSPOT_PORTAL_ID} formId={HUBSPOT_FORM_ID} region="na1" />
            ) : (
              <div className="text-center py-8">
                <p className="text-foreground/70 mb-4">
                  Configure suas credenciais do HubSpot nas variáveis de ambiente:
                </p>
                <ul className="text-sm text-foreground/60 space-y-2">
                  <li>NEXT_PUBLIC_HUBSPOT_PORTAL_ID</li>
                  <li>NEXT_PUBLIC_HUBSPOT_FORM_ID</li>
                </ul>
              </div>
            )}

            <p className="text-sm text-foreground/70 text-center mt-6">
              Ao enviar este formulário, você concorda com nossa{" "}
              <Link href="/politica-de-privacidade" className="underline hover:text-primary">
                política de privacidade
              </Link>
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
