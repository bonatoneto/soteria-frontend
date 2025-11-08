import GridContainer, { GridItem } from "../../CasesPreview/GridContainer";

export default function Hero() {
  return (
    <GridContainer
      cover="/assets/bg-home.mp4"
      coverType="video"
      cols={12}
      rows={2}
    >
      <GridItem
        colStart={3}
        colSpan={3}
        rowStart={1}
        className="flex items-center"
      >
        <p>
          Somos uma consultoria boutique de transformação de negócios que combina profundidade estratégica, visão sistêmica, tecnologia, pessoas e ciência de dados para transformar a experiência entre as marcas e seus clientes, criando conexões autênticas e orquestrando a transição destas organizações para o futuro.
        </p>
      </GridItem>
    </GridContainer>
  );
}
