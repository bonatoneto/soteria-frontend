import GridContainer, { GridItem } from "@/components/GridContainer";

type DiagnosticoProps = {
  textOne: string[];
};

export default function Diagnostico({ textOne }: DiagnosticoProps) {
  return (
    <GridContainer cols={12} rows={2} textMiddle={false}>
      <GridItem rowStart={1} colSpan={12} colStart={1}>
        <h2 className="text-mb-lg-title w-full leading-[100%] whitespace-nowrap md:text-lg-title md:leading-lg-title">
          {textOne[0]}
        </h2>
      </GridItem>
      <GridItem
        rowStart={2}
        colSpan={6}
        colStart={1}
        className="flex h-full items-center mr-10 text-xs leading-[125%]"
      >
        <p dangerouslySetInnerHTML={{ __html: textOne[1] }}></p>
      </GridItem>
      <GridItem
        rowStart={2}
        colSpan={6}
        colStart={7}
        className="flex h-full items-center mr-10 text-xs leading-[125%]"
      >
        <p dangerouslySetInnerHTML={{ __html: textOne[2] }}></p>
      </GridItem>
    </GridContainer>
  );
}
