import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CONTACT } from "@/lib/constants"

export const metadata: Metadata = {
  title: "Política de privacidade | Steffer",
  description: "Como a Steffer coleta, usa e protege os dados pessoais de quem visita o site e entra em contato.",
  alternates: { canonical: "https://www.steffer.com.br/politica-de-privacidade" },
}

const UPDATED_AT = "9 de dezembro de 2026"

const sections: { title: string; body: string[] }[] = [
  {
    title: "Quem somos",
    body: [
      "Esta política vale para o site steffer.com.br, da Steffer, consultoria de tecnologia que desenvolve automações, sistemas e soluções com inteligência artificial. A Steffer é a controladora dos dados pessoais tratados por meio deste site, nos termos da Lei Geral de Proteção de Dados (Lei nº 13.709/2018, LGPD).",
    ],
  },
  {
    title: "Quais dados coletamos",
    body: [
      "Dados que você nos envia: nome, e-mail, telefone, nome da empresa e a mensagem que você escreve no formulário de contato ou no WhatsApp.",
      "Dados de navegação: páginas visitadas, origem da visita (por exemplo, um anúncio ou uma busca no Google), tipo de dispositivo e navegador, coletados por cookies e ferramentas de medição.",
    ],
  },
  {
    title: "Para que usamos os dados",
    body: [
      "Responder ao seu contato, agendar o diagnóstico gratuito e enviar propostas que você pediu (base legal: procedimentos preliminares a um contrato, a seu pedido).",
      "Medir quais páginas, campanhas e anúncios trazem contatos, para melhorar o site e investir melhor em divulgação (base legal: legítimo interesse).",
      "Cumprir obrigações legais, quando aplicável.",
    ],
  },
  {
    title: "Com quem compartilhamos",
    body: [
      "Não vendemos seus dados. Usamos fornecedores que tratam dados em nosso nome: HubSpot (formulários e gestão de contatos), Google (Google Ads e medição de conversões), Vercel (hospedagem e estatísticas de acesso) e Meta (WhatsApp). Alguns desses fornecedores podem armazenar dados fora do Brasil, com as salvaguardas previstas na LGPD.",
      "Quando você envia o formulário depois de clicar em um anúncio, o seu e-mail pode ser enviado ao Google de forma criptografada (hash), apenas para medir se o anúncio gerou o contato.",
    ],
  },
  {
    title: "Cookies",
    body: [
      "Usamos cookies para lembrar suas preferências, entender como o site é usado e medir campanhas. Você pode recusar cookies não essenciais no aviso do site ou apagá-los nas configurações do seu navegador.",
    ],
  },
  {
    title: "Por quanto tempo guardamos",
    body: [
      "Guardamos os dados de contato enquanto houver relação comercial ou interesse em retomá-la, e pelo prazo exigido por lei. Depois disso, os dados são apagados ou anonimizados.",
    ],
  },
  {
    title: "Seus direitos",
    body: [
      "Você pode pedir, a qualquer momento, para confirmar se tratamos seus dados, acessá-los, corrigi-los, apagá-los, receber uma cópia ou revogar seu consentimento. Também pode reclamar à Autoridade Nacional de Proteção de Dados (ANPD).",
    ],
  },
]

export default function PoliticaDePrivacidadePage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <section className="pt-32 pb-20 md:pt-40 md:pb-28 px-6">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
            Política de <span className="text-primary">privacidade</span>
          </h1>
          <p className="text-foreground/60 mb-12">Atualizada em {UPDATED_AT}</p>

          {sections.map((section) => (
            <div key={section.title} className="mb-10">
              <h2 className="text-2xl font-bold mb-4">{section.title}</h2>
              {section.body.map((paragraph) => (
                <p key={paragraph} className="text-lg text-foreground/70 leading-relaxed mb-4 text-pretty">
                  {paragraph}
                </p>
              ))}
            </div>
          ))}

          <div className="mb-10">
            <h2 className="text-2xl font-bold mb-4">Como falar com a gente</h2>
            <p className="text-lg text-foreground/70 leading-relaxed text-pretty">
              Para qualquer pedido sobre seus dados, escreva para{" "}
              <a href={`mailto:${CONTACT.email}`} className="text-primary hover:underline">
                {CONTACT.email}
              </a>
              . Respondemos em até 15 dias.
            </p>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  )
}
