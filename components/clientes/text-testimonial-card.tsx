import { Quote } from "lucide-react"
import { ClientLogoImage } from "@/components/clientes/client-logo-image"
import type { TextTestimonial } from "@/lib/testimonials"

export function TextTestimonialCard({ testimonial }: { testimonial: TextTestimonial }) {
  return (
    <figure className="relative h-full rounded-card border border-primary/20 bg-background/50 p-6">
      <Quote className="absolute right-4 top-4 h-8 w-8 text-primary/20" aria-hidden="true" />
      <blockquote className="mb-6 leading-relaxed text-foreground/80 text-pretty">“{testimonial.quote}”</blockquote>
      <figcaption className="flex items-center justify-between gap-4 border-t border-primary/20 pt-4">
        <div>
          <div className="font-semibold text-foreground">{testimonial.author}</div>
          <div className="text-sm text-foreground/70">
            {testimonial.role}, {testimonial.company}
          </div>
        </div>
        <ClientLogoImage logo={testimonial.logo} />
      </figcaption>
    </figure>
  )
}
