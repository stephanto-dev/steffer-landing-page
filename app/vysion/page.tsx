import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { VysionHero } from "@/components/vysion/hero"
import { VysionFeatures } from "@/components/vysion/features"
import { VysionCase } from "@/components/vysion/case"
import { VysionFAQ } from "@/components/vysion/faq"
import { ContactSection } from "@/components/contact-section"
import { DEFAULT_OG_IMAGE } from "@/lib/constants"

const PAGE_URL = "https://www.steffer.com.br/vysion"
const TITLE = "Vysion | Plataforma clínica para neuroimunologia e esclerose múltipla"
const DESCRIPTION =
  "Histórico clínico, protocolos, exames e agenda num só lugar para equipes que acompanham pessoas com " +
  "esclerose múltipla. Nasceu no NNI do Hospital Felício Rocho."

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PAGE_URL, type: "website", images: [DEFAULT_OG_IMAGE] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [DEFAULT_OG_IMAGE.url] },
}

export default function VysionPage() {
  return (
    <main className="min-h-screen bg-background">
      {/* Same @id as the makesOffer entry on the home, so both describe one product */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            "@id": "https://lp.vysion.steffer.com.br/#software",
            name: "VYSION",
            applicationCategory: "MedicalApplication",
            operatingSystem: "Web",
            description:
              "Plataforma clínica para neuroimunologia: histórico clínico, protocolos, exames e agenda num só " +
              "lugar, para equipes que acompanham pessoas com esclerose múltipla.",
            url: "https://lp.vysion.steffer.com.br/",
            mainEntityOfPage: PAGE_URL,
            publisher: { "@type": "Organization", name: "Steffer", url: "https://www.steffer.com.br" },
          }),
        }}
      />
      <Header />
      <VysionHero />
      <VysionFeatures />
      <VysionCase />
      <VysionFAQ />
      <ContactSection />
      <Footer />
    </main>
  )
}
