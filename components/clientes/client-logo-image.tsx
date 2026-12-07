import type { ClientLogo } from "@/lib/testimonials"

// Logos are trimmed to the mark and shown 48px tall; wide ones (Gonferr, NNI) cap at 128px so they
// do not outweigh the square-ish ones.
export function ClientLogoImage({ logo }: { logo: ClientLogo }) {
  return (
    <img
      src={logo.src}
      alt={logo.alt}
      width={logo.width}
      height={logo.height}
      loading="lazy"
      className="h-12 w-auto max-w-32 shrink-0 object-contain object-left"
    />
  )
}
