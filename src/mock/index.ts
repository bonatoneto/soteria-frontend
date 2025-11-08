import { ClientApresentationProps } from "@/components/HomeSections/ClientApresentation";

export const MOCK_CLIENTS: ClientApresentationProps[] = [
  {
    uid: "gazin",
    title: "Gazin",
    segment: "Varejo",
    description:
      "A Gazin enfrentava um problema crítico: carrinhos abandonados estavam custando milhões em receita perdida. Como uma das maiores redes varejistas do Brasil, a empresa precisava de uma solução que funcionasse na velocidade do varejo moderno. Em 20 dias, implementamos uma jornada automatizada via WhatsApp integrada ao Salesforce Marketing Cloud que resultou em +23,7% de crescimento nas vendas da Black Friday 2024.",
    coverImage: "/assets/images/bg-gazin.png",
    coverType: "image",
    coverOpacity: 0.3,
  },
  {
    uid: "angelus",
    title: "Angelus",
    segment: "Assistência familiar",
    description:
      "O Grupo Angelus, referência em assistência familiar no Sul do Brasil, operava com dados fragmentados entre vendas e atendimento, impactando diretamente na tomada de decisões estratégicas e limitando o potencial do time comercial. Conduzimos um projeto de transformação digital que resultou em um aumento de 77% na produtividade dos consultores  e na geração de inteligência estratégica em todo o ciclo de relacionamento.",
  }
]
