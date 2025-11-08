import GridContainer, {
  GridItem,
} from "@/components/CasesPreview/GridContainer";

export default function ManifestSection() {
  return (
    <GridContainer>
      <GridItem rowStart={2} colStart={5} colEnd={6} colSpan={2}>
        <p>
          Em um mundo onde 62% dos consumidores abandonam marcas após uma única
          experiência negativa*, algo está quebrado. E não é a tecnologia.
          Empresas gastam milhões em ferramentas isoladas, ignorando o
          verdadeiro problema: a falta de orquestração entre estratégia,
          pessoas, tecnologia e dados. Negócios que sobrevivem não apenas
          decifram padrões em tempo real. Eles integram ecossistemas digitais.
          Traduzem insights em experiências fluidas e hiperpersonalizadas,
          transformando cada interação em um ciclo de inovação que se alimenta
          continuamente. Aqui, os sistemas não seguem fórmulas, eles se
          reinventam. Antecipam demandas invisíveis e transformam interações em
          relacionamentos genuinamente significativos. Porque no século da
          experiência, fidelidade não se negocia. Se conquista.
          <br />
          <br />
          *Fonte: CX Trends 2025
        </p>
      </GridItem>
    </GridContainer>
  );
}
