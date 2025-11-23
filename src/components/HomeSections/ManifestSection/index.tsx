import GridContainer, { GridItem } from "@/components/GridContainer";

const paragraphs = [
  `Em um mundo onde 62% dos consumidores abandonam marcas após uma única experiência negativa*, algo está quebrado. E não é a tecnologia.`,
  `Empresas gastam milhões em ferramentas isoladas, ignorando o verdadeiro problema: a falta de orquestração entre estratégia, pessoas, tecnologia e dados.`,
  `Negócios que sobrevivem não apenas decifram padrões em tempo real. Eles integram ecossistemas digitais. Traduzem insights em experiências fluidas e hiperpersonalizadas, transformando cada interação em um ciclo de inovação que se alimenta continuamente.`,
  `Aqui, os sistemas não seguem fórmulas, eles se reinventam. Antecipam demandas invisíveis e transformam interações em relacionamentos genuinamente significativos.`,
];

const closingLine = `Porque no século da experiência, fidelidade não se negocia. Se conquista.`;
const sourceLine = `*Fonte: CX Trends 2025`;

export default function ManifestSection() {
  return (
    <GridContainer cols={8}>
      <GridItem
        className="
          mb-1 col-start-1 row-start-2 col-span-8 
          md:col-start-1 md:mb-5
          lg:mb-14 lg:col-start-5 lg:col-span-4
          xl:mb-11 xl:col-start-6 xl:col-span-3
          2xl:col-start-6 2xl:col-span-3
          3xl:col-start-7 3xl:col-span-3
        "
      >
        <div className="max-w-[52ch] text-left">
          {/* Parágrafos principais */}
          <div className="space-y-2 2xl:space-y-3">
            {paragraphs.map((text, index) => (
              <p
                key={index}
                className="text-[clamp(0.58rem,0.79vw,0.938rem)] leading-relaxed text-[#737373]"
              >
                {text}
              </p>
            ))}

            {/* Frase de fechamento */}
            <p className="text-[clamp(0.73rem,0.8vw,0.938rem)] leading-relaxed text-[#737373]">
              {closingLine}
            </p>
          </div>

          {/* Fonte */}
          <p className="mt-1 text-[clamp(0.73rem,0.7vw,0.938rem)] text-[#737373]">
            {sourceLine}
          </p>
        </div>
      </GridItem>
    </GridContainer>
  );
}
