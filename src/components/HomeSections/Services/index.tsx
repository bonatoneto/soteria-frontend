import GridContainer, {
  GridItem,
} from "@/components/CasesPreview/GridContainer";

export default function Services() {
  return (
    <GridContainer
      rows={2}
      cols={12}
      textMiddle={false}
      coverType="image"
      cover="/assets/images/bg-services.png"
      coverOpacity={1}
    >
      <GridItem rowStart={1} colSpan={12} colStart={1}>
        <h3 className="text-[10rem] leading-40">Serviços</h3>
      </GridItem>
      <GridItem
        rowStart={2}
        colSpan={3}
        colEnd={10}
        colStart={9}
        className="h-full flex items-center mb-6"
      >
        <p className="text-lg">
          Com métodos utilizados pelas organizações mais robustas dos nossos
          dias, como Nestlé, John Deere, Piracanjuba, entre outras.
        </p>
      </GridItem>
    </GridContainer>
  );
}
