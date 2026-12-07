import type { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "Página não encontrada | Steffer",
  robots: { index: false, follow: true },
}

export default function NotFound() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <section className="section-y pt-32 md:pt-40">
        <div className="container-site text-center">
          <h1 className="section-title">Página não encontrada</h1>
          <p className="section-subtitle">A página que você procura não existe ou mudou de endereço.</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
            <Button asChild>
              <Link href="/">Voltar para o início</Link>
            </Button>
            <Link href="/blog" className="font-semibold text-primary hover:underline">Ver o blog</Link>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  )
}
