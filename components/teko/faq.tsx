import { ProductFAQ, type FaqItem } from "@/components/product-faq"
import { CONTACT } from "@/lib/constants"

const TEKO_FAQS: FaqItem[] = [
  {
    question: "Qual software usar para gestão de escalas médicas e plantões?",
    answer:
      "O Teko foi feito para isso: gera e mantém a escala médica do hospital em tempo real, com alertas de conflito, trava de qualificação por setor, troca de plantão pelo WhatsApp e cálculo automático de repasse.",
  },
  {
    question: "Como substituir a planilha de escala de plantão por um sistema?",
    answer:
      "Com o Teko, a escala sai da planilha e passa a existir num lugar só, atualizado em tempo real para todos. Os médicos continuam usando o WhatsApp, então a adoção não depende de instalar um app novo. No Felício Rocho, a adesão do corpo clínico chegou a 100%.",
  },
  {
    question: "Dá pra trocar plantão médico pelo WhatsApp?",
    answer:
      "Sim. No Teko, o médico pede a troca pelo WhatsApp, o colega aceita e a escala se atualiza na hora para todos, com o registro da troca guardado.",
  },
  {
    question: "Como calcular o repasse médico automaticamente?",
    answer:
      "As regras financeiras são configuradas uma vez, por contrato, setor, dia e horário. A partir daí o Teko calcula o repasse de cada profissional e de cada unidade com base nos plantões que a secretária confirmou, e exporta para a folha.",
  },
  {
    question: "O Teko serve para que tipo de hospital?",
    answer:
      "Para qualquer porte: de ambulatórios, clínicas e UPAs a hospitais de médio porte e grandes redes hospitalares que hoje controlam a escala em planilha e WhatsApp.",
  },
  {
    question: "Quem desenvolve o Teko?",
    answer:
      "A Steffer, consultoria brasileira de tecnologia e automação com IA, em parceria com o Hospital Felício Rocho.",
  },
  {
    question: "Como ver o Teko funcionando?",
    answer: `Agende uma demonstração pelo WhatsApp ${CONTACT.whatsapp.display} ou pelo e-mail ${CONTACT.email}.`,
  },
]

export function TekoFAQ() {
  return <ProductFAQ faqs={TEKO_FAQS} />
}
