import GridContainer, {
  GridItem,
} from "@/components/CasesPreview/GridContainer";

const paragraphs = [
  `Em um mundo onde 62% dos consumidores abandonam marcas após uma única experiência negativa*, algo está quebrado. E não é a tecnologia.`,
  `Empresas gastam milhões em ferramentas isoladas, ignorando o verdadeiro problema: a falta de orquestração entre estratégia, pessoas, tecnologia e dados.`,
  `Negócios que sobrevivem não apenas decifram padrões em tempo real. Eles integram ecossistemas digitais. Traduzem insights em experiências fluidas e hiperpersonalizadas, transformando cada interação em um ciclo de inovação que se alimenta continuamente.`,
  `Aqui, os sistemas não seguem fórmulas, eles se reinventam. Antecipam demandas invisíveis e transformam interações em relacionamentos genuinamente significativos.`,
  // no último, já coloco as quebras de linha dentro da string
  `Porque no século da experiência, fidelidade não se negocia. Se conquista.

*Fonte: CX Trends 2025`,
];

export default function ManifestSection() {
  return (
    <GridContainer>
      <GridItem
        rowStart={2}
        colStart={5}
        colEnd={2}
        colSpan={2}
        className="mb-8"
      >
        {paragraphs.map((text, index) => (
          <p
            key={index}
            className="text-[clamp(0.75rem,0.80vw,1.125rem)] mb-2 whitespace-pre-line"
          >
            {text}
          </p>
        ))}
      </GridItem>
    </GridContainer>
  );
}
