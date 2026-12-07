import { FileText, X, TrendingDown, HelpCircle } from "lucide-react"
import { Reveal } from "@/components/motion/reveal"
import { ContactCTA } from "@/components/contact-cta"

export function ProblemSection() {
  const problems = [
    {
      icon: FileText,
      title: "Processos manuais que consomem horas da equipe",
    },
    {
      icon: X,
      title: "Erros operacionais por retrabalho humano",
    },
    {
      icon: TrendingDown,
      title: "Baixa produtividade e custos elevados",
    },
    {
      icon: HelpCircle,
      title: "Ferramentas de IA compradas mas nunca usadas",
    },
  ]

  return (
    <section className="section-y bg-background">
      <div className="container-site">
        <Reveal className="section-header">
          <h2 className="section-title">
            Quanto dinheiro você está perdendo com <span className="text-primary">processos manuais?</span>
          </h2>

          <p className="section-subtitle">
            Se sua equipe gasta mais de 10 horas por semana em tarefas repetitivas, você está jogando dinheiro fora.
            Veja se você se identifica:
          </p>
        </Reveal>

        <div className="max-w-3xl mx-auto divide-y divide-border">
          {problems.map((problem, index) => {
            const Icon = problem.icon
            return (
              <Reveal key={index} index={index} className="flex items-center gap-5 py-6">
                <Icon className="h-8 w-8 text-primary flex-shrink-0" aria-hidden="true" />
                <p className="text-lg text-foreground leading-relaxed">{problem.title}</p>
              </Reveal>
            )
          })}
        </div>

        <div className="mt-12 text-center">
          <ContactCTA>Veja quanto pode economizar</ContactCTA>
        </div>
      </div>
    </section>
  )
}
