import { Target, Brain, CheckCircle, Users, MessageCircle, BarChart3 } from "lucide-react"
import { Reveal } from "@/components/motion/reveal"

// Cards render statically (no per-card entrance animation): they carry
// hover-reactive border/shadow styles, and a translating or fading-in
// element under a resting cursor flickers the hover state on and off.

export function DifferentialsSection() {
  const differentials = [
    {
      icon: Target,
      title: "Personalização Total",
      description: "Cada solução é desenhada especificamente para seu contexto, não templates genéricos",
    },
    {
      icon: Brain,
      title: "Entendimento Profundo",
      description: "Mergulhamos no seu negócio para entender as nuances que fazem a diferença",
    },
    {
      icon: CheckCircle,
      title: "Implementação que Funciona",
      description: "Tecnologia que sua equipe realmente usa e que se encaixa na rotina real",
    },
    {
      icon: Users,
      title: "Parceria Humano + IA",
      description: "Automações que potencializam pessoas, não substituem",
    },
    {
      icon: MessageCircle,
      title: "Time Disponível",
      description: "Suporte próximo e acessível para dúvidas, ajustes e evoluções",
    },
    {
      icon: BarChart3,
      title: "ROI Mensurável",
      description: "Métricas claras de economia de tempo e recursos desde o início",
    },
  ]

  return (
    <section id="sobre" className="section-y bg-background">
      <div className="container-site">
        <Reveal className="section-header">
          <h2 className="section-title">Por que escolher a Steffer?</h2>
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          {/* 9:16 portrait: whole photo on lg, sticky beside the cards; 4:5 crop on mobile keeps both faces */}
          <img
            src="/images/socios-steffer.webp"
            alt="Os dois sócios da Steffer, sorrindo lado a lado"
            width={900}
            height={1600}
            loading="lazy"
            className="w-full aspect-[4/5] lg:aspect-[9/16] lg:sticky lg:top-28 lg:self-start object-cover object-[center_40%] rounded-card border border-primary/20"
          />

          <div className="grid md:grid-cols-2 gap-6">
            {differentials.map((diff, index) => {
              const Icon = diff.icon
              return (
                <div
                  key={index}
                  className="bg-gradient-to-br from-card to-card-secondary border border-primary/20 rounded-card p-8 hover:border-accent/60 transition-all hover:shadow-lg hover:shadow-accent/20 glow-accent"
                >
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{diff.title}</h3>
                  <p className="text-foreground/70 leading-relaxed">{diff.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
