"use client"

import { Card } from "@/components/ui/card"
import { Check, X } from "lucide-react"
import { Reveal } from "@/components/motion/reveal"

const comparisons: { criteria: string; steffer: CellValue; dev: CellValue; diy: CellValue; agency: CellValue }[] = [
  {
    criteria: "Tempo de implementação",
    steffer: "4-8 semanas",
    dev: "3-6 meses",
    diy: "Nunca termina",
    agency: "3-4 meses",
  },
  {
    criteria: "Custo inicial",
    steffer: "Menos de R$ 10k",
    dev: "R$ 60k+",
    diy: '"Grátis" (tempo)',
    agency: "R$ 40k+",
  },
  {
    criteria: "Entende seu negócio",
    steffer: true,
    dev: false,
    diy: true,
    agency: false,
  },
  {
    criteria: "Suporte contínuo",
    steffer: true,
    dev: false,
    diy: false,
    agency: "Extra",
  },
  {
    criteria: "Garantia de resultado",
    steffer: true,
    dev: false,
    diy: false,
    agency: false,
  },
]

type CellValue = string | boolean

// ✓/✗ are icons only: the sr-only text gives screen readers "Sim"/"Não"
function ComparisonCell({ value, highlight = false }: { value: CellValue; highlight?: boolean }) {
  if (typeof value === "boolean") {
    return value ? (
      <>
        <Check className="h-5 w-5 text-primary mx-auto" aria-hidden="true" />
        <span className="sr-only">Sim</span>
      </>
    ) : (
      <>
        <X className="h-5 w-5 text-foreground/50 mx-auto" aria-hidden="true" />
        <span className="sr-only">Não</span>
      </>
    )
  }
  return <span className={`text-sm ${highlight ? "text-primary font-semibold" : "text-foreground/70"}`}>{value}</span>
}

const competitors = [
  { key: "dev", label: "Contratar Dev" },
  { key: "diy", label: "Fazer Sozinho" },
  { key: "agency", label: "Agência" },
] as const

export function ComparisonSection() {
  return (
    <section className="section-y">
      <div className="container-site">
        <Reveal className="section-header">
          <h2 className="section-title">
            Steffer vs. <span className="text-primary">Outras Soluções</span>
          </h2>
          <p className="section-subtitle">Compare e entenda por que somos a escolha certa para sua empresa</p>
        </Reveal>

        <Reveal>
          <Card className="overflow-hidden rounded-card bg-background/50 border-primary/20">
            {/* relative: the sr-only cells are absolute; without it they escape this scroll box and widen the page */}
            <div className="relative overflow-x-auto">
              <table className="w-full min-w-max sm:min-w-0">
                <thead>
                  <tr className="border-b border-primary/20">
                    <th className="p-2 sm:p-4 min-w-[150px] sm:min-w-[200px]">
                      <span className="sr-only">Critério</span>
                    </th>
                    <th className="text-center p-2 sm:p-4 font-bold text-sm text-primary bg-primary/10 min-w-[120px] sm:min-w-[140px]">
                      Steffer
                    </th>
                    {competitors.map((competitor) => (
                      <th
                        key={competitor.key}
                        className="text-center p-2 sm:p-4 font-semibold text-sm text-foreground/70 min-w-[120px] sm:min-w-[140px]"
                      >
                        {competitor.label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {comparisons.map((row) => (
                    <tr key={row.criteria} className="border-b border-primary/10 last:border-0">
                      <th scope="row" className="text-left p-2 sm:p-4 font-medium text-sm text-foreground/80">
                        {row.criteria}
                      </th>
                      <td className="text-center p-2 sm:p-4 bg-primary/5">
                        <ComparisonCell value={row.steffer} highlight />
                      </td>
                      {competitors.map((competitor) => (
                        <td key={competitor.key} className="text-center p-2 sm:p-4">
                          <ComparisonCell value={row[competitor.key]} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </Reveal>

        <div className="text-center mt-8">
          <p className="text-base text-foreground/70">
            Quer entender melhor como podemos ajudar sua empresa?{" "}
            <a href="#contato" className="text-primary hover:underline font-semibold">
              Fale com um especialista
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}
