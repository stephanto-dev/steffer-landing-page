import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ContactSection } from "@/components/contact-section"
import { ContactCTA } from "@/components/contact-cta"
import { Reveal } from "@/components/motion/reveal"
import { VideoCase, type VideoCaseStory } from "@/components/clientes/video-case"
import { TextTestimonialCard } from "@/components/clientes/text-testimonial-card"
import { TEXT_TESTIMONIALS, VIDEO_TESTIMONIALS } from "@/lib/testimonials"
import { DEFAULT_OG_IMAGE } from "@/lib/constants"

const PAGE_URL = "https://www.steffer.com.br/clientes"
const TITLE = "Clientes | Resultados reais, contados por quem usa"
const DESCRIPTION =
  "Hospitais, lojas e empresas que trocaram processo manual por tecnologia sob medida: " +
  "depoimentos em vídeo do Hospital Felício Rocho e do Núcleo de Neuroimunologia."

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PAGE_URL, images: [DEFAULT_OG_IMAGE] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [DEFAULT_OG_IMAGE.url] },
}

// Full story of each video testimonial, keyed by its anchor on this page
const STORIES: Record<string, VideoCaseStory> = {
  davi: {
    title: "Um sistema de gestão de pacientes feito sob medida para o cuidado de longo prazo",
    challenge:
      "O NNI atende pessoas com doenças autoimunes neurológicas. Esse cuidado depende de acompanhar cada " +
      "paciente por anos. A equipe precisava de mais controle para saber se cada tratamento estava adequado e " +
      "se as orientações estavam sendo seguidas. Também queria que o núcleo acompanhasse o avanço da " +
      "tecnologia na assistência.",
    solution:
      "Desenvolvemos um sistema de navegação e acompanhamento de pacientes com metodologia ágil, Duplo " +
      "Diamante e Design Thinking. A entrega foi por fases e se baseou em testes, feedback constante e ajustes " +
      "feitos junto com o uso real da equipe. Como o sistema lida com dados médicos, a segurança da informação " +
      "veio em primeiro lugar. Tem IA para ler documentos, auditoria e registro de cada alteração.",
    result:
      "O sistema virou o pilar do funcionamento do núcleo. Na implantação, foram mapeadas mais de 1.800 " +
      "tarefas que estavam perdidas. Hoje dá mais segurança e eficiência ao tratamento a longo prazo.",
    note: "Esse sistema nasceu no NNI e hoje é o Vysion, nossa plataforma clínica para neuroimunologia.",
    cta: { label: "Conhecer o Vysion", href: "https://lp.vysion.steffer.com.br/" },
  },
  lourenco: {
    title: "Gestão de escalas médicas com rastreabilidade e repasse automático",
    challenge:
      "A escala médica era feita em planilhas. Não havia controle confiável das trocas de plantão. Quando uma " +
      "troca falhava, achar o responsável dava muito trabalho e atrasava a solução. O repasse financeiro " +
      "também exigia conferência manual, plantão a plantão.",
    solution:
      "Com a Teko, desenvolvemos uma plataforma de trocas de plantão para centenas de usuários. Ela organiza " +
      "solicitações e confirmações e avisa por e-mail e WhatsApp. O sistema também calcula o repasse " +
      "financeiro seguindo regras complexas. Cada troca fica registrada, e as falhas na escala aparecem " +
      "destacadas antes de virarem problema.",
    result:
      "O repasse completo, com os valores a pagar, sai em dois cliques. A gestão ficou mais ágil, ganhou tempo " +
      "e passou a ter informação confiável.",
    cta: { label: "Conhecer o Teko", href: "/teko" },
    secondaryCta: { label: "Ler o case completo", href: "/cases/hospital-felicio-rocho" },
  },
}

export default function ClientesPage() {
  return (
    <main className="min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://www.steffer.com.br" },
              { "@type": "ListItem", position: 2, name: "Clientes", item: PAGE_URL },
            ],
          }),
        }}
      />
      <Header />

      <section className="relative px-6 pb-16 pt-32 md:pb-24 md:pt-40">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-accent/20 via-transparent to-transparent" />
        <div className="container-site relative z-10 text-center">
          <h1 className="mx-auto max-w-4xl text-4xl font-bold leading-tight text-balance md:text-6xl">
            Resultados reais, contados por quem usa
          </h1>
          <p className="section-subtitle md:text-xl">
            Hospitais, lojas e empresas que trocaram processo manual por tecnologia sob medida.
          </p>
        </div>
      </section>

      <section className="section-y bg-card/30">
        <div className="container-site space-y-24">
          {VIDEO_TESTIMONIALS.map((testimonial, index) => (
            <VideoCase key={testimonial.anchor} testimonial={testimonial} story={STORIES[testimonial.anchor]} priority={index === 0} />
          ))}
        </div>
      </section>

      <section className="section-y">
        <div className="container-site">
          <Reveal className="section-header">
            <h2 className="section-title">Também dizem</h2>
          </Reveal>
          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-2">
            {TEXT_TESTIMONIALS.map((testimonial, index) => (
              <Reveal key={testimonial.author} index={index}>
                <TextTestimonialCard testimonial={testimonial} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y bg-card-secondary">
        <Reveal className="container-site text-center">
          <h2 className="section-title">Quer ser o próximo case?</h2>
          <p className="section-subtitle mb-10">
            Conte o processo manual que mais incomoda. Respondemos em até 24h.
          </p>
          <ContactCTA>Agendar um papo</ContactCTA>
        </Reveal>
      </section>

      <ContactSection />
      <Footer />
    </main>
  )
}
