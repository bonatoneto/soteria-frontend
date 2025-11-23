import GridContainer, { GridItem } from "@/components/GridContainer";

export default function Hero() {
  return (
    <GridContainer
      cover="/assets/bg-home.mp4"
      coverType="video"
      cols={12}
      rows={2}
      invert
      coverOpacity={0.3}
    >
      <GridItem className="flex items-center col-span-9 lg:col-span-4 lg:col-start-4 mt-10">
        <div className="text-[clamp(0.75rem,1vw,1.125rem)] leading-relaxed">
          <p className="m-0">
            Somos uma consultoria boutique de transformação de
          </p>
          <p className="m-0">
            negócios que combina profundidade estratégica, visão
          </p>
          <p className="m-0">
            sistêmica, tecnologia, pessoas e ciência de dados para
          </p>
          <p className="m-0">
            transformar a experiência entre as marcas e seus clientes,
          </p>
          <p className="m-0">
            criando conexões autênticas e orquestrando a transição
          </p>
          <p className="m-0">destas organizações para o futuro.</p>
        </div>
      </GridItem>
    </GridContainer>
  );
}
