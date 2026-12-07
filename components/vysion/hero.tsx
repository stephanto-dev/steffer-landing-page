import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { YoutubeVideo } from "@/components/youtube-video"
import { CONTACT } from "@/lib/constants"

// The demo is booked on the Vysion landing page, which has its own form (like Teko's hero)
const VYSION_DEMO_URL = "https://lp.vysion.steffer.com.br/#demonstracao"

export function VysionHero() {
  return (
    <section className="relative pt-32 pb-16 md:pt-40 md:pb-24 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-accent/20 via-transparent to-transparent pointer-events-none" />

      <div className="container-site relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance leading-tight">
            Vysion: <span className="text-primary">plataforma clínica para neuroimunologia</span>
          </h1>

          <p className="text-lg md:text-xl text-foreground/70 mb-8 leading-relaxed text-pretty">
            O Vysion reúne histórico clínico, protocolos, exames e agenda num só lugar, para serviços hospitalares e
            núcleos de neuroimunologia que acompanham pessoas com esclerose múltipla. A equipe clínica vê o paciente
            inteiro numa tela, a recepção cuida da agenda sem acesso a dados clínicos e a coordenação acompanha os
            indicadores do serviço. Foi desenvolvido pela Steffer dentro do Núcleo de Neuroimunologia (NNI) do
            Hospital Felício Rocho, em Belo Horizonte (MG), onde está em uso.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-6">
            <Button
              size="lg"
              asChild
              className="bg-primary text-primary-foreground hover:bg-primary/90 glow-primary font-semibold"
            >
              <a href={VYSION_DEMO_URL} target="_blank" rel="noopener noreferrer">
                Agendar demonstração
                <ArrowRight className="ml-2 h-5 w-5" aria-hidden="true" />
              </a>
            </Button>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center text-sm text-foreground/70">
            <a href={CONTACT.whatsapp.link} target="_blank" rel="noopener noreferrer" className="hover:text-primary">
              {CONTACT.whatsapp.display}
            </a>
            <span className="hidden sm:inline" aria-hidden="true">
              ·
            </span>
            <a href={`mailto:${CONTACT.email}`} className="hover:text-primary">
              {CONTACT.email}
            </a>
          </div>
        </div>

        <figure className="mx-auto mt-16 max-w-4xl">
          <YoutubeVideo
            youtubeId="thgoPo-DQak"
            title="Demonstração do Vysion"
            orientation="horizontal"
            posterSrc="/images/vysion/demo-capa.webp"
          />
          <figcaption className="mt-3 text-center text-sm text-foreground/70">
            Veja o Vysion em ação (1 min 29 s)
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
