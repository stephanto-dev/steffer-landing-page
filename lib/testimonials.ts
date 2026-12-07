// Testimonials shown on the home ("Quem já trabalha com a gente") and on /clientes.
// People, names, roles and quotes are authorized by the clients.

/** Client logo: transparent WebP in public/images/clientes, trimmed to the mark, for a light background */
export type ClientLogo = {
  src: string
  alt: string
  /** Intrinsic size of the file, so the browser reserves the right box before it loads */
  width: number
  height: number
}

export type VideoTestimonial = {
  /** Anchor of the full case on /clientes (e.g. /clientes#davi) */
  anchor: string
  name: string
  role: string
  /** YouTube Shorts id; embedded only after click */
  youtubeId: string
  quote: string
  logo: ClientLogo
}

export type TextTestimonial = {
  quote: string
  author: string
  role: string
  company: string
  logo: ClientLogo
}

export const VIDEO_TESTIMONIALS: VideoTestimonial[] = [
  {
    anchor: "davi",
    name: "Dr. Davi Queiroz",
    role: "Neurologista e coordenador do NNI, Hospital Felício Rocho",
    youtubeId: "MdayiXi2ZVo",
    quote: "A Steffer consegue traduzir o que é necessidade em algo prático.",
    logo: { src: "/images/clientes/logo-nni.webp", alt: "NNI, Núcleo de Neuroimunologia", width: 520, height: 256 },
  },
  {
    anchor: "lourenco",
    name: "Dr. Lourenço G. Ferreira",
    role: "Médico e integrante do Conselho Técnico, Hospital Felício Rocho",
    youtubeId: "V_VnjVKoV_w",
    quote: "Isso facilitou muito o nosso dia a dia. Recomendo a Teko para outros hospitais e gestores.",
    logo: { src: "/images/clientes/logo-felicio-rocho.webp", alt: "Hospital Felício Rocho", width: 380, height: 256 },
  },
]

export const TEXT_TESTIMONIALS: TextTestimonial[] = [
  {
    quote: "Reduzimos 15 horas por semana em atendimento manual. O chatbot da Steffer paga sozinho todo mês.",
    author: "Leandro Ferreira",
    role: "Sócio Administrador",
    company: "Gonferr Construir",
    logo: { src: "/images/clientes/logo-gonferr.webp", alt: "Gonferr Rede Construir", width: 580, height: 174 },
  },
  {
    quote:
      "Finalmente uma consultoria que entende de negócio, não só de tecnologia. Implementação impecável.",
    author: "Luciana Gonçalves",
    role: "Dona",
    company: "Loja Megamix",
    logo: { src: "/images/clientes/logo-mega-mix.webp", alt: "Mega Mix", width: 306, height: 256 },
  },
]
