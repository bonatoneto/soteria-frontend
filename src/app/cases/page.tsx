'use client'

import CasePreview from "@/components/CasesPreview/CasePreview";
import FooterComponent from "@/components/Footer";
import AnimatedMenu from "@/components/Menu";
import OpacityTransitionCases from "@/components/OpacityTransitionCases";
import Link from "next/link";

const CASES = [
  {
    uid: "gazin",
    title: "Gazin",
    description:
      "A Gazin enfrentava um problema crítico: carrinhos abandonados estavam custando milhões em receita perdida. Como uma das maiores redes varejistas do Brasil, a empresa precisava de uma solução que funcionasse na velocidade do varejo moderno. Em 20 dias, implementamos uma jornada automatizada via WhatsApp integrada ao Salesforce Marketing Cloud que resultou em +23,7% de crescimento nas vendas da Black Friday 2024. ",
    cover: "/assets/images/bg-gazin.png"
  },
  {
    uid: "gazin",
    title: "Angelus",
    description:
      "A Angelus precisava aumentar a eficiência de suas campanhas de marketing. Em parceria com a Salesforce, implementamos uma solução personalizada que integrou dados de clientes e automação de marketing. O resultado foi um aumento de 30% na taxa de conversão em apenas 3 meses.",
    cover: "/assets/images/bg-drivers.png"
  },
  {
    uid: "itau",
    title: "Itaú",
    description:
      "O Itaú buscava melhorar a experiência do cliente em suas plataformas digitais. Desenvolvemos uma estratégia de transformação digital que incluiu a implementação de chatbots inteligentes e personalização de conteúdo. Isso resultou em um aumento de 25% na satisfação do cliente e uma redução de 15% nos custos operacionais.",
    cover: "/assets/images/bg-services.png"
  },
  {
    uid: "magalu",
    title: "Magazine Luiza",
    description:
      "O Magazine Luiza enfrentava desafios na integração de seus canais de vendas online e offline. Implementamos uma solução omnichannel que sincronizou inventário, dados de clientes e campanhas de marketing. Como resultado, a empresa viu um aumento de 20% nas vendas totais e uma melhoria significativa na fidelidade do cliente.",
    cover: "/assets/images/bg-drivers.png"
  }
];

export default function CasesPage() {
  return (
    <>
      <AnimatedMenu />
      <OpacityTransitionCases>
        {CASES.map((caseItem) => (
          <CasePreview
            key={caseItem.uid}
            title={caseItem.title}
            text={caseItem.description}
            cover={caseItem.cover}
            uid={caseItem.uid}
          />
        ))}
      </OpacityTransitionCases>
      {/* <FooterComponent /> */}
    </>
  );
}
