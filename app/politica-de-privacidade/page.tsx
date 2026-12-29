import type { ReactNode } from "react"
import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CONTACT, PRIVACY_POLICY_VERSION } from "@/lib/constants"

export const metadata: Metadata = {
  title: "Política de privacidade | Steffer",
  description: "Como a Steffer coleta, usa e protege os dados pessoais de quem visita o site e entra em contato.",
  alternates: { canonical: "https://www.steffer.com.br/politica-de-privacidade" },
}

// UTC because the version is a plain date: in Brasília time it would show the day before
const UPDATED_AT = new Date(PRIVACY_POLICY_VERSION).toLocaleDateString("pt-BR", {
  dateStyle: "long",
  timeZone: "UTC",
})

const DATA_PROTECTION_OFFICER = { name: "Vinicius Stephanto", email: "stephanto@steffer.com.br" }

export default function PoliticaDePrivacidadePage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <section className="pt-32 pb-20 md:pt-40 md:pb-28 px-6">
        <div className="max-w-3xl mx-auto text-lg text-foreground/70 leading-relaxed">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance text-foreground">
            Política de <span className="text-primary">privacidade</span>
          </h1>
          <p className="text-base text-foreground/60 mb-12">Atualizada em {UPDATED_AT}</p>

          <Paragraph>
            Esta política explica o que acontece com os seus dados quando você visita <strong>steffer.com.br</strong>,
            pede o diagnóstico gratuito ou fala com a gente.
          </Paragraph>
          <Paragraph>
            Ela não vale para os sistemas que desenvolvemos para clientes. Cada sistema tem a própria política.
          </Paragraph>

          <PolicySection title="1. Quem é responsável">
            <Paragraph>
              A <strong>Steffer</strong>, consultoria de tecnologia que desenvolve automações, sistemas e soluções com
              inteligência artificial, é a controladora dos dados deste site. Isso quer dizer que é ela quem decide como
              eles são usados, conforme a Lei Geral de Proteção de Dados (Lei nº 13.709/2018, a LGPD).
            </Paragraph>
            <Paragraph>
              Contato para qualquer assunto de privacidade: <EmailLink email={CONTACT.email} />.
            </Paragraph>
            <Paragraph>
              Encarregado pelo tratamento de dados pessoais: {DATA_PROTECTION_OFFICER.name},{" "}
              <EmailLink email={DATA_PROTECTION_OFFICER.email} />.
            </Paragraph>
          </PolicySection>

          <PolicySection title="2. Quais dados coletamos">
            <PolicyTable
              header={["Quando", "Dados"]}
              rows={[
                [
                  "Você envia o formulário",
                  "Nome, e-mail, telefone, empresa (se informar) e a mensagem que você escrever",
                ],
                [
                  "Você fala com a gente pelo WhatsApp ou por e-mail",
                  "Seu número ou e-mail, seu nome de perfil e o conteúdo da conversa",
                ],
                ["Você navega no site", "Endereço IP, tipo de aparelho e navegador, páginas visitadas, data e hora"],
                [
                  "Você chega por um anúncio ou campanha",
                  "O código do clique e o nome da campanha, que vêm no próprio link",
                ],
                [
                  "Você aceita os cookies de medição e anúncios",
                  "Retorno ao site, páginas vistas e se o anúncio gerou um contato",
                ],
              ]}
            />
            <Paragraph>Não envie senhas, dados de saúde ou dados de clientes seus pelo formulário.</Paragraph>
          </PolicySection>

          <PolicySection title="3. Para que usamos e com qual base legal">
            <PolicyTable
              header={["Uso", "Base legal na LGPD"]}
              rows={[
                [
                  "Responder ao seu contato, marcar o diagnóstico gratuito e enviar proposta",
                  "Passos anteriores a um contrato, a seu pedido (art. 7º, V)",
                ],
                [
                  "Retomar uma conversa comercial que você começou",
                  "Legítimo interesse (art. 7º, IX). Você pode pedir para parar quando quiser",
                ],
                ["Contar visitas de forma agregada, sem cookies", "Legítimo interesse (art. 7º, IX)"],
                ["Medir anúncios e reconhecer visitas, com cookies", "Seu consentimento (art. 7º, I)"],
                ["Manter o site no ar e seguro", "Legítimo interesse (art. 7º, IX)"],
                [
                  "Cumprir a lei e nos defender em processos",
                  "Obrigação legal e exercício de direitos (art. 7º, II e VI)",
                ],
              ]}
            />
            <Paragraph>
              <strong>Sobre os anúncios.</strong> Se você aceitar os cookies e enviar o formulário, seu e-mail pode ser
              enviado ao Google transformado em código (hash). O Google usa esse código para nos dizer se o anúncio gerou
              o contato.
            </Paragraph>
            <Paragraph>Não vendemos seus dados e não tomamos decisões automáticas sobre você com eles.</Paragraph>
          </PolicySection>

          <PolicySection title="4. Com quem compartilhamos">
            <PolicyTable
              header={["Fornecedor", "O que faz", "Onde pode tratar os dados"]}
              rows={[
                ["HubSpot", "Formulário, cadastro de contatos e medição de visitas", "Estados Unidos"],
                ["Vercel", "Hospedagem do site e contagem de visitas sem cookies", "Estados Unidos e outros países"],
                ["Google Ads", "Medição de anúncios", "Estados Unidos e outros países"],
                [
                  "YouTube (Google)",
                  "Vídeos das páginas. O player só carrega quando você aperta play, mas a imagem de capa pode vir do YouTube",
                  "Estados Unidos e outros países",
                ],
                [
                  "Meta (WhatsApp)",
                  "Conversa pelo WhatsApp, se você escolher esse canal",
                  "Estados Unidos e outros países",
                ],
              ]}
            />
            <Paragraph>Também podemos entregar dados a autoridades quando a lei obrigar.</Paragraph>
            <Paragraph>
              Quando um fornecedor trata dados fora do Brasil, usamos os mecanismos de transferência internacional
              previstos na LGPD (arts. 33 a 36), como as cláusulas-padrão da ANPD.
            </Paragraph>
          </PolicySection>

          <PolicySection title="5. Cookies">
            <Paragraph>
              Cookies são pequenos arquivos que o site guarda no seu navegador. Os de medição e anúncios só são ligados se
              você aceitar no aviso do site.
            </Paragraph>
            <PolicyTable
              header={["Tipo", "Para que serve", "Duração"]}
              rows={[
                ["Necessário: sua escolha sobre cookies", "Lembrar se você aceitou ou recusou", "Até 6 meses"],
                [
                  <>
                    Medição: HubSpot (<Code>__hstc</Code>, <Code>hubspotutk</Code>, <Code>__hssc</Code>,{" "}
                    <Code>__hssrc</Code>)
                  </>,
                  "Saber quais páginas foram vistas e ligar a visita ao formulário que você enviou",
                  "De 30 minutos a 6 meses",
                ],
                [
                  <>
                    Anúncios: Google Ads (<Code>_gcl_au</Code> e parecidos)
                  </>,
                  "Saber se um anúncio gerou um contato",
                  "Até 90 dias",
                ],
                [
                  <>
                    Anúncios: origem da visita (<Code>steffer_attribution</Code>)
                  </>,
                  "Guardar de qual campanha você veio",
                  "Até fechar a aba",
                ],
              ]}
            />
            <Paragraph>
              Você pode mudar de ideia a qualquer momento em “Preferências de cookies”, no rodapé, ou apagar os cookies no
              navegador. Recusar não impede o uso do site nem do formulário.
            </Paragraph>
          </PolicySection>

          <PolicySection title="6. Por quanto tempo guardamos">
            <PolicyList
              items={[
                <>
                  <strong>Contatos e conversas:</strong> até 2 anos depois do último contato. Se você virar cliente, pelo
                  tempo do contrato e pelos prazos da lei.
                </>,
                <>
                  <strong>Registros técnicos de acesso:</strong> até 6 meses.
                </>,
                <>
                  <strong>Cookies:</strong> pelos prazos da tabela acima.
                </>,
              ]}
            />
            <Paragraph>Depois disso, apagamos os dados ou tiramos deles tudo o que identifica você.</Paragraph>
          </PolicySection>

          <PolicySection title="7. Seus direitos">
            <Paragraph>Você pode pedir, sem custo:</Paragraph>
            <PolicyList
              items={[
                "confirmação de que tratamos seus dados e uma cópia deles;",
                "correção do que estiver errado;",
                "exclusão, bloqueio ou anonimização, quando a lei permitir;",
                "a lista de com quem compartilhamos;",
                "a portabilidade dos dados;",
                "a retirada do consentimento;",
                "a parada do uso baseado em legítimo interesse.",
              ]}
            />
            <Paragraph>
              Escreva para <EmailLink email={CONTACT.email} />. Podemos pedir uma informação para confirmar que é você.
              Respondemos em até 15 dias.
            </Paragraph>
            <Paragraph>
              Se não ficar satisfeito, você também pode reclamar à Agência Nacional de Proteção de Dados (ANPD), em{" "}
              <a href="https://www.gov.br/anpd" className="text-primary hover:underline">
                gov.br/anpd
              </a>
              .
            </Paragraph>
          </PolicySection>

          <PolicySection title="8. Segurança">
            <Paragraph>
              O site usa conexão criptografada, e só quem precisa atender você acessa os contatos. Nenhum sistema é
              totalmente livre de risco. Se houver um incidente que possa causar dano relevante, avisaremos você e a ANPD.
            </Paragraph>
          </PolicySection>

          <PolicySection title="9. Crianças e adolescentes">
            <Paragraph>
              Este site é voltado a empresas. Não coletamos de propósito dados de menores de 18 anos.
            </Paragraph>
          </PolicySection>

          <PolicySection title="10. Mudanças nesta política">
            <Paragraph>
              Podemos atualizar este texto. A data no topo mostra a versão atual, e mudanças importantes serão avisadas no
              próprio site.
            </Paragraph>
          </PolicySection>
        </div>
      </section>
      <Footer />
    </main>
  )
}

function PolicySection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mt-10">
      <h2 className="text-2xl font-bold mb-4 text-foreground">{title}</h2>
      {children}
    </div>
  )
}

function Paragraph({ children }: { children: ReactNode }) {
  return <p className="mb-4 text-pretty">{children}</p>
}

function PolicyList({ items }: { items: ReactNode[] }) {
  return (
    <ul className="mb-4 list-disc space-y-2 pl-6">
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  )
}

function PolicyTable({ header, rows }: { header: string[]; rows: ReactNode[][] }) {
  return (
    // Focusable so the keyboard can scroll it sideways on narrow screens
    <div tabIndex={0} role="region" aria-label={header.join(", ")} className="mb-4 overflow-x-auto">
      <table className="w-full min-w-[28rem] border-collapse text-left text-base">
        <thead>
          <tr className="border-b border-border text-foreground">
            {header.map((title) => (
              <th key={title} scope="col" className="py-3 pr-4 font-semibold">
                {title}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((cells, rowIndex) => (
            <tr key={rowIndex} className="border-b border-border align-top">
              {cells.map((cell, cellIndex) => (
                <td key={cellIndex} className="py-3 pr-4">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function EmailLink({ email }: { email: string }) {
  return (
    <a href={`mailto:${email}`} className="text-primary hover:underline">
      {email}
    </a>
  )
}

function Code({ children }: { children: string }) {
  return <code className="[font-family:monospace] text-sm">{children}</code>
}
