import GridContainer, { GridItem } from "../CasesPreview/GridContainer";

export default function Numbers() {
  return (
    <GridContainer cols={6} rows={2} textMiddle={false}>
      <GridItem colSpan={4} rowStart={1}>
        <h3 className="text-[10rem] leading-40">By the numbers</h3>
      </GridItem>
      <GridItem
        rowStart={2}
        colSpan={1}
        colStart={2}
        className="flex items-center h-full"
      >
        <div className="flex flex-col items-center gap-6">
          <span className="text-[10rem] leading-40">+13</span>
          <p className="text-lg leading-6 h-24 mx-16">bilhões de reais é o faturamento somado de nossos clientes</p>
        </div>
      </GridItem>
      <GridItem
        rowStart={2}
        colSpan={1}
        colStart={3}
        className="flex items-center h-full"
      >
        <div className="flex flex-col items-center gap-6">
          <span className="text-[10rem] leading-40">26</span>
          <p className="leading-6 h-24 mx-12 pl-3">é o número de estados em que nossos clientes estão presentes</p>
        </div>
      </GridItem>
      <GridItem
        rowStart={2}
        colSpan={1}
        colStart={4}
        className="flex items-center h-full"
      >
        <div className="flex flex-col gap-6">
          <span className="text-[10rem] leading-40">+15</span>
          <p className="leading-6 h-24 mx-9 pr-4">bilhões de reais é o faturamento somado de nossos clientes</p>
        </div>
      </GridItem>
      <GridItem
        rowStart={2}
        colSpan={1}
        colStart={5}
        className="flex items-center h-full"
      >
        <div className="flex flex-col items-center gap-6">
          <span className="text-[10rem] leading-40">10</span>
          <p className="leading-6 h-24 mx-10 pl-14">é o nosso NPS (satisfação de nossos clientes)</p>
        </div>
      </GridItem>
    </GridContainer>
  );
}
