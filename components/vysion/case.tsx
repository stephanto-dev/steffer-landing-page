import Link from "next/link"
import { ArrowRight, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Reveal } from "@/components/motion/reveal"

export function VysionCase() {
  return (
    <section className="section-y">
      <div className="container-site">
        <div className="mx-auto max-w-5xl">
          <Reveal className="section-header">
            <h2 className="section-title">
              Caso: <span className="text-primary">Núcleo de Neuroimunologia (NNI)</span>
            </h2>
          </Reveal>

          <Reveal>
            <Card className="p-8 md:p-12 rounded-card bg-background/50 border-primary/20">
              <p className="text-lg text-foreground/80 leading-relaxed mb-8">
                O Vysion nasceu no NNI do Hospital Felício Rocho. No dia da instalação, mapeou mais de 1.800 tarefas de
                cuidado nos pacientes: o trabalho que a equipe já fazia todo dia, agora visível, com prazo e
                prioridade.
              </p>

              <div className="flex items-center gap-3 mb-4">
                <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0" aria-hidden="true" />
                <span className="text-lg font-semibold">1.800+ tarefas de cuidado mapeadas no dia da instalação</span>
              </div>
              <div className="flex items-center gap-3 mb-8">
                <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0" aria-hidden="true" />
                <span className="text-lg font-semibold">Em uso diário pela equipe do NNI</span>
              </div>

              <figure className="mb-8">
                <blockquote className="text-xl font-medium leading-snug text-balance">
                  “Não imaginamos mais nossa vida no atendimento sem a ferramenta.”
                </blockquote>
                <figcaption className="mt-2 text-sm text-foreground/70">Dra. Letícia Drummond, neurologista</figcaption>
              </figure>

              <Button
                size="lg"
                variant="outline"
                asChild
                className="self-start border-primary/50 text-foreground hover:bg-primary/10"
              >
                <Link href="/clientes#davi">
                  Ler o case completo
                  <ArrowRight className="ml-2 h-5 w-5" aria-hidden="true" />
                </Link>
              </Button>
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
