import GridContainer, { GridItem } from "../../CasesPreview/GridContainer";

export default function Hero() {
  return (
    <GridContainer
      cover="/assets/bg-home.mp4"
      coverType="video"
      cols={12}
      rows={2}
    >
      <GridItem className="flex items-center col-span-9 lg:col-span-4 lg:col-start-4 mt-10">
        <p className="text-[clamp(0.75rem,1vw,1.125rem)]">
          Somos uma consultoria boutique de transformação de negócios que
          combina profundidade estratégica, visão sistêmica, tecnologia, pessoas
          e ciência de dados para transformar a experiência entre as marcas e
          seus clientes, criando conexões autênticas e orquestrando a transição
          destas organizações para o futuro.
        </p>
      </GridItem>
    </GridContainer>
  );
}
