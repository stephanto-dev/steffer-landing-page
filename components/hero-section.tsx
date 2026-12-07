"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Check, ChevronDown } from "lucide-react"
import { motion, useReducedMotion } from "framer-motion"

const EASE = [0.22, 1, 0.36, 1] as const

const trustSignals = [
  "Até 70% menos tempo em tarefas repetitivas",
  "ROI médio em 3 meses",
  "Parceria humano + IA",
]

function ElegantShape({
  className,
  delay = 0,
  width = 400,
  height = 100,
  rotate = 0,
  gradient = "from-primary/[0.14]",
  reduceMotion,
}: {
  className?: string
  delay?: number
  width?: number
  height?: number
  rotate?: number
  gradient?: string
  reduceMotion: boolean | null
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -80, rotate: rotate - 12 }}
      animate={{ opacity: 1, y: 0, rotate }}
      transition={{ duration: 1.8, delay, ease: EASE, opacity: { duration: 1 } }}
      className={`absolute ${className}`}
    >
      <motion.div
        animate={reduceMotion ? undefined : { y: [0, 16, 0] }}
        transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
        style={{ width, height }}
        className="relative"
      >
        <div
          className={`absolute inset-0 rounded-full bg-gradient-to-r to-transparent ${gradient} backdrop-blur-[2px] border border-primary/10 shadow-[0_8px_32px_0_rgba(11,203,191,0.10)]`}
        />
      </motion.div>
    </motion.div>
  )
}

export function HeroSection() {
  const reduceMotion = useReducedMotion()
  return (
    <section className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden pt-24 pb-16 px-6">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-accent/20 via-transparent to-transparent pointer-events-none" />

      {/* Floating decorative shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <ElegantShape
          delay={0.3}
          width={520}
          height={120}
          rotate={12}
          gradient="from-primary/[0.14]"
          className="left-[-8%] top-[16%]"
          reduceMotion={reduceMotion}
        />
        <ElegantShape
          delay={0.5}
          width={380}
          height={95}
          rotate={-14}
          gradient="from-accent/[0.10]"
          className="right-[-4%] top-[62%]"
          reduceMotion={reduceMotion}
        />
        <ElegantShape
          delay={0.4}
          width={260}
          height={65}
          rotate={-7}
          gradient="from-primary/[0.12]"
          className="left-[4%] bottom-[10%]"
          reduceMotion={reduceMotion}
        />
        <ElegantShape
          delay={0.6}
          width={170}
          height={48}
          rotate={22}
          gradient="from-accent/[0.10]"
          className="right-[16%] top-[10%]"
          reduceMotion={reduceMotion}
        />
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-4 sm:mb-6 text-balance leading-tight animate-fade-in-up">
          Tecnologia que se adapta ao seu negócio.<br />
          <span className="text-primary">Não o contrário.</span>
        </h1>

        <p className="text-base sm:text-lg md:text-xl text-foreground/70 mb-8 sm:mb-10 max-w-3xl mx-auto leading-relaxed text-pretty animate-fade-in-up">
          No meio de tanta complexidade e novidade, ter ajuda de quem entende do assunto faz toda a diferença.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 animate-fade-in-up">
          <Button
            asChild
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 glow-primary glow-primary-breathing font-semibold h-14 px-8 text-base sm:text-lg w-full sm:w-auto"
          >
            <a href="#contato">
              Agendar consultoria gratuita
              <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
            </a>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-primary/50 text-foreground hover:bg-primary/10 hover:text-foreground font-semibold h-14 px-8 text-base sm:text-lg w-full sm:w-auto"
          >
            <a href="#contato">Ver como funciona</a>
          </Button>
        </div>

        {/* Trust signals */}
        <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 mt-8 animate-fade-in-up">
          {trustSignals.map((signal) => (
            <div key={signal} className="flex items-center gap-1.5">
              <Check className="h-4 w-4 text-primary flex-shrink-0" aria-hidden="true" />
              <span className="text-sm text-foreground/70">{signal}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll cue */}
      <motion.a
        href="#credibilidade"
        aria-label="Rolar para o próximo conteúdo"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-foreground/60 hover:text-primary transition-colors"
        animate={reduceMotion ? undefined : { y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
      >
        <ChevronDown className="h-6 w-6" />
      </motion.a>
    </section>
  )
}
