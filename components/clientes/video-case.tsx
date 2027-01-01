import type { ReactNode } from "react"
import { ArrowRight } from "lucide-react"
import { Reveal } from "@/components/motion/reveal"
import { YoutubeVideo } from "@/components/youtube-video"
import { ClientLogoImage } from "@/components/clientes/client-logo-image"
import type { VideoTestimonial } from "@/lib/testimonials"

export type VideoCaseStory = {
  title: string
  challenge: string
  solution: string
  result: string
  /** Optional closing line after the result (e.g. the product the case became) */
  note?: string
  cta: { label: string; href: string }
  secondaryCta?: { label: string; href: string }
}

function CaseParagraph({ label, children }: { label: string; children: ReactNode }) {
  return (
    <p className="leading-relaxed text-foreground/80">
      <strong className="text-foreground">{label}</strong> {children}
    </p>
  )
}

export function VideoCase({ testimonial, story, priority }: { testimonial: VideoTestimonial; story: VideoCaseStory; priority?: boolean }) {
  return (
    <article id={testimonial.anchor} className="grid items-start gap-10 md:grid-cols-[minmax(0,320px)_1fr] md:gap-16">
      {priority ? (
        <div className="mx-auto w-full max-w-xs md:sticky md:top-28">
          <YoutubeVideo youtubeId={testimonial.youtubeId} title={testimonial.name} priority={priority} />
        </div>
      ) : (
        <Reveal className="mx-auto w-full max-w-xs md:sticky md:top-28">
          <YoutubeVideo youtubeId={testimonial.youtubeId} title={testimonial.name} priority={priority} />
        </Reveal>
      )}

      <Reveal index={1} className="space-y-5">
        <ClientLogoImage logo={testimonial.logo} />
        <div>
          <p className="text-lg font-semibold">{testimonial.name}</p>
          <p className="text-sm text-foreground/70">{testimonial.role}</p>
        </div>
        <h2 className="text-2xl font-bold text-balance md:text-3xl">{story.title}</h2>
        <CaseParagraph label="O desafio:">{story.challenge}</CaseParagraph>
        <CaseParagraph label="A solução:">{story.solution}</CaseParagraph>
        <CaseParagraph label="O resultado:">{story.result}</CaseParagraph>
        {story.note && <p className="leading-relaxed text-foreground/80">{story.note}</p>}
        <blockquote className="text-xl font-medium leading-snug text-foreground text-balance">
          “{testimonial.quote}”
        </blockquote>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          <a href={story.cta.href} className="inline-flex items-center gap-1 font-semibold text-primary hover:underline">
            {story.cta.label} <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
          {story.secondaryCta && (
            <a href={story.secondaryCta.href} className="inline-flex items-center gap-1 font-semibold text-primary hover:underline">
              {story.secondaryCta.label} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
        </div>
      </Reveal>
    </article>
  )
}
