import GridContainer, {
  GridItem,
} from "@/components/CasesPreview/GridContainer";

export default function Gazin() {
  return (
    <GridContainer
      rows={2}
      cols={12}
      textMiddle={false}
      coverType="image"
      cover="/assets/images/bg-gazin.png"
      coverOpacity={1}
    >
      <GridItem rowStart={1} colStart={1} colSpan={2}>
        <h3 className="text-[10rem] leading-40">Gazin</h3>
      </GridItem>
      <GridItem
        rowStart={2}
        colSpan={3}
        colStart={9}
        className="h-full flex items-center"
      >
        <p>
          A Gazin enfrentava um problema crítico: carrinhos abandonados estavam
          custando milhões em receita perdida. Como uma das maiores redes
          varejistas do Brasil, a empresa precisava de uma solução que
          funcionasse na velocidade do varejo moderno. Em 20 dias, implementamos
          uma jornada automatizada via WhatsApp integrada ao Salesforce
          Marketing Cloud que resultou em +23,7% de crescimento nas vendas da
          Black Friday 2024.
        </p>
      </GridItem>
    </GridContainer>
  );
}
