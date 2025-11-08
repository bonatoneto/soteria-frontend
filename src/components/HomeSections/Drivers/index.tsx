import GridContainer, {
  GridItem,
} from "@/components/CasesPreview/GridContainer";

export default function Drivers() {
  return (
    <GridContainer rows={2} cols={12} textMiddle={false} coverType="image" cover="/assets/images/bg-drivers.png" coverOpacity={1}>
      <GridItem rowStart={1} colStart={1} colSpan={2}>
        <h3 className="text-[10rem] leading-40">Drivers</h3>
      </GridItem>
      <GridItem rowStart={2} colSpan={3} colStart={9} className="h-full flex items-center">
        <p>
          Os drivers traduzem nossos valores e ações, expressando como fazemos o
          que fazemos.
        </p>
      </GridItem>
    </GridContainer>
  );
}
