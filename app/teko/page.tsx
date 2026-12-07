import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { TekoHero } from "@/components/teko/hero"
import { TekoProblem } from "@/components/teko/problem"
import { TekoFeatures } from "@/components/teko/features"
import { TekoCase } from "@/components/teko/case"
import { TekoFAQ } from "@/components/teko/faq"
import { ContactSection } from "@/components/contact-section"
import type { Metadata } from "next"
import { DEFAULT_OG_IMAGE } from "@/lib/constants"

export const metadata: Metadata = {
  title: "Teko | Software de escala médica, troca de plantão pelo WhatsApp e repasse automático",
  description:
    "O Teko organiza escalas médicas, trocas de plantão pelo WhatsApp e o cálculo de repasses para hospitais. Nasceu e opera no Hospital Felício Rocho, em Belo Horizonte.",
  alternates: { canonical: "https://www.steffer.com.br/teko" },
  openGraph: {
    title: "Teko | Software de escala médica, troca de plantão pelo WhatsApp e repasse automático",
    description:
      "O Teko organiza escalas médicas, trocas de plantão pelo WhatsApp e o cálculo de repasses para hospitais. Nasceu e opera no Hospital Felício Rocho, em Belo Horizonte.",
    url: "https://www.steffer.com.br/teko",
    type: "website",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Teko | Software de escala médica, troca de plantão pelo WhatsApp e repasse automático",
    description:
      "O Teko organiza escalas médicas, trocas de plantão pelo WhatsApp e o cálculo de repasses para hospitais. Nasceu e opera no Hospital Felício Rocho, em Belo Horizonte.",
    images: [DEFAULT_OG_IMAGE.url],
  },
}

export default function TekoPage() {
  return (
    <main className="min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "Teko",
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web",
            description:
              "O Teko é um software de gestão de escalas médicas para hospitais. Ele substitui a planilha de plantão e os grupos de WhatsApp por uma escala única e sempre atualizada. Os médicos trocam plantão pelo próprio WhatsApp, e o repasse de cada profissional é calculado automaticamente.",
            url: "https://www.steffer.com.br/teko",
            offers: {
              "@type": "Offer",
              url: "https://www.steffer.com.br/teko",
            },
            publisher: {
              "@type": "Organization",
              name: "Steffer",
              url: "https://www.steffer.com.br",
            },
          }),
        }}
      />
      <Header />
      <TekoHero />
      <TekoProblem />
      <TekoFeatures />
      <TekoCase />
      <TekoFAQ />
      <section className="py-16 md:py-24 px-6 bg-card/30">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-balance">Saiba mais</h2>
          <div className="space-y-4">
            <p className="text-foreground/80">
              <Link
                href="/blog/repasse-medico-plantao-como-calcular"
                className="text-primary hover:underline font-semibold text-lg"
              >
                Como calcular o repasse médico de plantão →
              </Link>
            </p>
            <p className="text-foreground/80">
              <Link
                href="/blog/como-implantar-sistema-escala-medica-sair-da-planilha"
                className="text-primary hover:underline font-semibold text-lg"
              >
                Como implantar um sistema de escala médica e sair da planilha →
              </Link>
            </p>
          </div>
        </div>
      </section>
      <ContactSection />
      <Footer />
    </main>
  )
}
