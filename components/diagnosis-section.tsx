"use client"

import { Button } from "@/components/ui/button"
import { CheckCircle, Flame, Clock } from "lucide-react"
import { Reveal } from "@/components/motion/reveal"
import Link from "next/link"

export function DiagnosisSection() {
  const benefits = [
    {
      title: "Análise Personalizada",
      description: "Avaliação detalhada dos seus processos com maior potencial de automação",
    },
    {
      title: "Cálculo de ROI",
      description: "Projeção real de economia de tempo e recursos com as implementações",
    },
    {
      title: "Plano de Ação",
      description: "Roadmap priorizado de implementações com impacto x esforço",
    },
    {
      title: "Sessão de 45min",
      description: "Conversa com especialista para tirar todas as dúvidas",
    },
    {
      title: "Valor Real",
      description: "Diagnóstico com valor de R$ 5.000, totalmente grátis",
    },
  ]

  return (
    <section
      id="diagnostico"
      className="section-y bg-gradient-to-br from-card-secondary via-background to-card-secondary"
    >
      <div className="container-site">
        <Reveal className="section-header">
          <h2 className="section-title">Comece com um diagnóstico gratuito</h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-12 items-start md:items-center">
          {/* Left Column - Benefits */}
          <Reveal className="space-y-6 sm:space-y-8">
            <div>
              <h3 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-6">O que você recebe:</h3>
              <div className="space-y-3 sm:space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex gap-3 sm:gap-4">
                    <CheckCircle className="h-5 w-5 sm:h-6 sm:w-6 text-primary flex-shrink-0 mt-0.5 sm:mt-1" />
                    <div className="min-w-0">
                      <h4 className="font-semibold text-base sm:text-lg mb-1">{benefit.title}</h4>
                      <p className="text-foreground/70 text-sm sm:text-base">{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-card border border-primary/20 rounded-card p-4 sm:p-6">
              <h4 className="font-semibold text-base sm:text-lg mb-2 sm:mb-3">
                Por que o diagnóstico faz a diferença:
              </h4>
              <p className="text-foreground/70 leading-relaxed text-sm sm:text-base">
                Muitas empresas compram ferramentas antes de entender seus processos. Resultado? 95% das iniciativas de
                IA falham. Começamos pelo diagnóstico porque tecnologia sem estratégia é só mais uma despesa.
              </p>
            </div>
          </Reveal>

          {/* Right Column - CTA */}
          <Reveal index={1} className="space-y-6">
            {/* Pexels 34069 (free license), served as WebP by the Pexels CDN */}
            <img
              src="https://images.pexels.com/photos/34069/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=1200"
              alt="Notebook aberto sobre uma mesa de trabalho, com um painel de dados na tela"
              width={1200}
              height={800}
              loading="lazy"
              className="w-full aspect-[3/2] object-cover rounded-card border border-primary/20"
            />
          <div className="bg-card border border-primary/30 rounded-card p-6 sm:p-8 md:p-12 text-center">
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-6 justify-center mb-6 sm:mb-8">
              <div className="inline-flex items-center gap-2 justify-center">
                <span className="relative flex h-2 w-2 flex-shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                </span>
                <Flame className="h-4 w-4 text-primary flex-shrink-0" />
                <span className="text-sm font-semibold text-foreground">Apenas 20 vagas/mês</span>
              </div>
              <div className="inline-flex items-center gap-2 justify-center">
                <Clock className="h-4 w-4 text-primary flex-shrink-0" />
                <span className="text-sm font-semibold text-foreground">Resposta em 24h</span>
              </div>
            </div>

            <Button
              asChild
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 glow-primary font-semibold h-14 px-8 text-base sm:text-lg w-full mb-3 active:scale-95 transition-transform"
            >
              <a href="#contato">Agendar consultoria</a>
            </Button>

            <Link href="/diagnostico-gratuito" className="text-sm text-primary hover:underline inline-block mb-6 sm:mb-8">
              Saber mais sobre o diagnóstico gratuito →
            </Link>

            <div className="space-y-2 sm:space-y-3 text-sm text-foreground/70">
              <p className="flex items-center justify-center gap-2">
                <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                <span>Diagnóstico 100% gratuito</span>
              </p>
              <p className="flex items-center justify-center gap-2">
                <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                <span>Sem compromisso de contratação</span>
              </p>
              <p className="flex items-center justify-center gap-2">
                <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                <span>Roadmap de automação incluso</span>
              </p>
              <p className="flex items-center justify-center gap-2">
                <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                <span>Primeira conversa em até 24h</span>
              </p>
            </div>
          </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
