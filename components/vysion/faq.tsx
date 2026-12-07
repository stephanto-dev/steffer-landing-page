import { ProductFAQ, type FaqItem } from "@/components/product-faq"

// From the Vysion landing page FAQ. "Quanto custa?" stays only there: it carries the
// time-limited founders offer, which would go stale here.
const VYSION_FAQS: FaqItem[] = [
  {
    question: "Para quais equipes o Vysion foi criado?",
    answer:
      "Para serviços hospitalares e núcleos de neuroimunologia que acompanham pessoas com esclerose múltipla. Ele reúne a rotina da equipe clínica, da recepção e da coordenação.",
  },
  {
    question: "O Vysion substitui o prontuário que já usamos?",
    answer:
      "Ele pode substituir o prontuário atual, conviver com ele ou se integrar a ele. Na demonstração, vemos o que faz sentido para o seu serviço.",
  },
  {
    question: "Quem decide, o médico ou o sistema?",
    answer: "O profissional. O Vysion sugere e organiza; a decisão é sempre humana.",
  },
  {
    question: "Como a IA é usada?",
    answer:
      "Quando a instituição habilita o recurso, a IA sugere os campos a partir do PDF de um exame. O profissional confere, corrige e escolhe o que salvar. O PDF é usado só para a leitura e não fica guardado. Sugestões de progressão também dependem de confirmação médica para entrar no histórico.",
  },
  {
    question: "Quanto tempo leva a implantação?",
    answer:
      "Semanas, não meses. No NNI, as tarefas de cuidado dos pacientes foram mapeadas no dia da instalação.",
  },
  {
    question: "É possível trazer dados de planilhas?",
    answer:
      "Na conversa de implantação, avaliamos o formato e a qualidade das planilhas para definir a viabilidade e o escopo da migração.",
  },
  {
    question: "Serve para outras especialidades?",
    answer:
      "Hoje o foco é neuroimunologia. A base foi desenhada para crescer em novas linhas de cuidado, como AVC e oncologia.",
  },
  {
    question: "Quem desenvolve o Vysion?",
    answer:
      "A Steffer, consultoria brasileira de tecnologia e automação com IA, junto com a equipe do Núcleo de Neuroimunologia (NNI) do Hospital Felício Rocho.",
  },
  {
    question: "Como funcionam a demonstração e a proposta?",
    answer:
      "A demonstração dura 30 minutos e mostra o Vysion com a realidade do seu serviço. A proposta comercial é discutida de acordo com o escopo da instituição.",
  },
]

export function VysionFAQ() {
  return <ProductFAQ faqs={VYSION_FAQS} />
}
