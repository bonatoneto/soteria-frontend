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
  },
];

export const MOCK_DRIVE = [
  {
    uid: "human-first",
    title: "Human-First",
    text: "Para nós, as pessoas são o ponto de partida e o destino de tudo o que fazemos. Por isso, entendemos suas necessidades e desenvolvemos soluções que impactam tanto suas vidas quanto os negócios.",
  },
  {
    uid: "t-shape-strategy",
    title: "T-Shape Strategy",
    text: "Somente unindo visão sistêmica e profundidade é possível descobrir os reais problemas e combinar os elementos certos para construir soluções que criem novas e melhores realidades.",
  },
  {
    uid: "tech-dna",
    title: "Tech DNA",
    text: "Para que as empresas alcancem o próximo nível de maturidade, a estratégia deve ser pensada de forma digital. Para nós, a tecnologia não é apenas uma ferramenta, mas uma visão de mundo.",
  },
  {
    uid: "craft-solutions",
    title: "Craft Solutions",
    text: "Se cada contexto é único, cada solução deve ser cuidadosamente elaborada sob medida, como em uma alfaiataria. Grandes resultados são fruto da soma dos pequenos detalhes."
  },
  {
    uid: "results-oriented",
    title: "Results Oriented",
    text: "Nosso modelo de negócio foi projetado com um único objetivo: otimizar ao máximo os resultados. Para isso, equilibramos eficiência e inovação, considerando tanto o presente quanto o futuro dos negócios."
  }
];

export const MOCK_TESTIMONIALS = [
  {
    id: 1,
    text: "Revitalizar o relacionamento com o cliente exige mais do que um discurso: é preciso traduzir o estratégico em práticas operacionais do dia a dia. O modelo da Soteria aborda exatamente esse desafio e entrega valor real através da orquestração entre estratégia, cultura e tecnologia, evitando o 'vazamento de valor' presente em outras abordagens.",
    author: "Douglas Granitz",
    role: "Presidente na Hilton International Industries – USA"
  },
  {
    id: 2,
    text: "A parceria com a Soteria transformou completamente nossa operação. A implementação foi rápida e os resultados superaram nossas expectativas. A equipe demonstrou profundo conhecimento técnico e uma capacidade impressionante de traduzir necessidades de negócio em soluções práticas.",
    author: "Maria Silva",
    role: "Diretora de Operações na Tech Innovations"
  },
  {
    id: 3,
    text: "O que mais nos impressionou foi a abordagem centrada no ser humano. A Soteria não apenas entregou tecnologia, mas transformou a cultura da nossa organização. Os resultados em produtividade e satisfação da equipe foram além do esperado.",
    author: "Carlos Mendes",
    role: "CEO na Future Retail Group"
  },
  {
    id: 4,
    text: "Trabalhar com a Soteria foi uma experiência única. A combinação de visão estratégica com execução impecável nos permitiu alcançar resultados que pareciam impossíveis. Recomendo fortemente para qualquer empresa que busca transformação real.",
    author: "Ana Paula Costa",
    role: "VP de Marketing na Global Solutions"
  }
];

export const CASES = [
  {
    uid: "gazin",
    title: "Gazin",
    description:
      "A Gazin enfrentava um problema crítico: carrinhos abandonados estavam custando milhões em receita perdida. Como uma das maiores redes varejistas do Brasil, a empresa precisava de uma solução que funcionasse na velocidade do varejo moderno. Em 20 dias, implementamos uma jornada automatizada via WhatsApp integrada ao Salesforce Marketing Cloud que resultou em +23,7% de crescimento nas vendas da Black Friday 2024. ",
    cover: "/assets/images/bg-gazin.png",
  },
  {
    uid: "gazin",
    title: "Angelus",
    description:
      "A Angelus precisava aumentar a eficiência de suas campanhas de marketing. Em parceria com a Salesforce, implementamos uma solução personalizada que integrou dados de clientes e automação de marketing. O resultado foi um aumento de 30% na taxa de conversão em apenas 3 meses.",
    cover: "/assets/images/bg-drivers.png",
  },
  {
    uid: "itau",
    title: "Itaú",
    description:
      "O Itaú buscava melhorar a experiência do cliente em suas plataformas digitais. Desenvolvemos uma estratégia de transformação digital que incluiu a implementação de chatbots inteligentes e personalização de conteúdo. Isso resultou em um aumento de 25% na satisfação do cliente e uma redução de 15% nos custos operacionais.",
    cover: "/assets/images/bg-services.png",
  },
  {
    uid: "magalu",
    title: "Magazine Luiza",
    description:
      "O Magazine Luiza enfrentava desafios na integração de seus canais de vendas online e offline. Implementamos uma solução omnichannel que sincronizou inventário, dados de clientes e campanhas de marketing. Como resultado, a empresa viu um aumento de 20% nas vendas totais e uma melhoria significativa na fidelidade do cliente.",
    cover: "/assets/images/bg-drivers.png",
  },
];
