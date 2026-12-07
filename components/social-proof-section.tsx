import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Reveal } from "@/components/motion/reveal"
import { YoutubeShort } from "@/components/clientes/youtube-short"
import { TextTestimonialCard } from "@/components/clientes/text-testimonial-card"
import { ClientLogoImage } from "@/components/clientes/client-logo-image"
import { TEXT_TESTIMONIALS, VIDEO_TESTIMONIALS } from "@/lib/testimonials"

export function SocialProofSection() {
  return (
    <section id="clientes" className="section-y bg-card/30">
      <div className="container-site">
        <Reveal className="section-header">
          <h2 className="section-title">Quem já trabalha com a gente</h2>
        </Reveal>

        <div className="mx-auto grid max-w-3xl grid-cols-1 gap-8 sm:grid-cols-2">
          {VIDEO_TESTIMONIALS.map((video, index) => (
            <Reveal key={video.anchor} index={index} className="flex flex-col">
              <YoutubeShort youtubeId={video.youtubeId} title={video.name} />
              <div className="mt-4">
                <ClientLogoImage logo={video.logo} />
              </div>
              <p className="mt-1 text-lg font-semibold">{video.name}</p>
              <p className="text-sm text-foreground/70">{video.role}</p>
              <blockquote className="mt-3 flex-1 leading-relaxed text-foreground/80">“{video.quote}”</blockquote>
              <Link
                href={`/clientes#${video.anchor}`}
                className="mt-4 inline-flex items-center gap-1 font-semibold text-primary hover:underline"
              >
                Ler o case completo <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>
          ))}
        </div>

        <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-2">
          {TEXT_TESTIMONIALS.map((testimonial, index) => (
            <Reveal key={testimonial.author} index={index}>
              <TextTestimonialCard testimonial={testimonial} />
            </Reveal>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link href="/clientes" className="inline-flex items-center gap-1 font-semibold text-primary hover:underline">
            Ver todos os depoimentos <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}
