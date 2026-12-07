import type { LucideIcon } from "lucide-react"
import {
  Activity,
  BellRing,
  CalendarCheck,
  CheckCircle2,
  EyeOff,
  FileText,
  History,
  LayoutDashboard,
  ListChecks,
  Mail,
  ShieldCheck,
  SlidersHorizontal,
} from "lucide-react"
import { Card } from "@/components/ui/card"
import { Reveal } from "@/components/motion/reveal"

type FeatureGroup = {
  audience: string
  features: { icon: LucideIcon; text: string }[]
}

// What Vysion does, grouped by who uses it (same structure as the Vysion landing page chapters)
const FEATURE_GROUPS: FeatureGroup[] = [
  {
    audience: "equipe clínica",
    features: [
      {
        icon: Activity,
        text: "O paciente inteiro numa tela: tratamento ativo, risco clínico em 11 eixos e a variação de cada escala desde a última consulta",
      },
      {
        icon: BellRing,
        text: "Aviso quando uma medida atinge o critério de progressão. Nada entra no histórico sem a confirmação médica",
      },
      {
        icon: ListChecks,
        text: "Protocolo de tratamento vira cronograma: os exames e a RM de cada etapa viram tarefas com prazo",
      },
      {
        icon: CheckCircle2,
        text: "Registrou o exame, a RM ou a consulta, a tarefa correspondente se fecha sozinha. As atrasadas ficam no topo",
      },
      {
        icon: FileText,
        text: "Exames com IA: o formulário aparece preenchido a partir do PDF do laboratório, e o profissional confere e corrige antes de salvar",
      },
      {
        icon: Mail,
        text: "Pedido, receita e relatório num só e-mail, enviado só se o paciente autorizou a comunicação",
      },
    ],
  },
  {
    audience: "recepção",
    features: [
      {
        icon: CalendarCheck,
        text: "Marca, remarca e confirma consultas sem acesso a diagnóstico, exame ou tratamento",
      },
      {
        icon: ListChecks,
        text: "Agenda e tarefas conversam: agendou o retorno, a tarefa se fecha; o paciente faltou, ela reabre",
      },
    ],
  },
  {
    audience: "coordenação e gestão",
    features: [
      {
        icon: LayoutDashboard,
        text: "Indicadores consolidados do serviço, como a distribuição por fenótipo e os pacientes por tratamento ativo",
      },
      {
        icon: EyeOff,
        text: "A gestão do hospital tem um perfil só de leitura, sem nome de paciente",
      },
    ],
  },
  {
    audience: "segurança e controle",
    features: [
      {
        icon: ShieldCheck,
        text: "Cada pessoa vê só o que o seu perfil permite",
      },
      {
        icon: History,
        text: "Trilha de auditoria: toda alteração clínica fica registrada, com o antes e o depois",
      },
      {
        icon: SlidersHorizontal,
        text: "Cada hospital configura o seu: catálogo de exames, vacinas, campos extras, protocolos próprios e a marca do hospital",
      },
    ],
  },
]

export function VysionFeatures() {
  return (
    <section className="section-y bg-card/30">
      <div className="container-site">
        <div className="mx-auto max-w-5xl">
          <Reveal className="section-header">
            <h2 className="section-title">
              O que o Vysion <span className="text-primary">faz</span>
            </h2>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-2">
            {FEATURE_GROUPS.map((group, index) => {
              // Groups with 3+ items take the full row and spread their items in columns
              const isWide = group.features.length >= 3
              const listColumnsClassName = group.features.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"
              return (
                <Reveal key={group.audience} index={index} className={isWide ? "md:col-span-2" : undefined}>
                  <Card className="h-full p-8 rounded-card bg-background/50 border-primary/20">
                    <h3 className="text-2xl font-bold mb-6">
                      Para <span className="text-primary">{group.audience}</span>
                    </h3>
                    <ul className={`grid gap-4 ${isWide ? `${listColumnsClassName} md:gap-x-10` : ""}`}>
                      {group.features.map((feature) => (
                        <li key={feature.text} className="flex items-start gap-3">
                          <feature.icon className="mt-1 h-5 w-5 flex-shrink-0 text-primary" aria-hidden="true" />
                          <span className="text-foreground/80">{feature.text}</span>
                        </li>
                      ))}
                    </ul>
                  </Card>
                </Reveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
