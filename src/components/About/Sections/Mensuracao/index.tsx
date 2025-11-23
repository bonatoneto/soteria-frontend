import GridContainer, { GridItem } from "@/components/GridContainer";

type MensuracaoProps = {
  textThree: string[];
};

export default function Mensuracao({ textThree }: MensuracaoProps) {
  return (
    <GridContainer cols={12} rows={2} textMiddle={false}>
      <GridItem rowStart={1} colSpan={12} colStart={1}>
        <h2
          className="text-mb-lg-title w-full leading-[100%] md:text-lg-title md:leading-lg-title hyphens-auto"
          lang="pt"
        >
          Mensuração
        </h2>
      </GridItem>
      <GridItem
        rowStart={2}
        colSpan={6}
        colStart={1}
        className="flex h-full items-center mr-10 text-xs"
      >
        <p className="leading-[175%]"  dangerouslySetInnerHTML={{ __html: textThree[1] }}></p>
      </GridItem>
      <GridItem
        rowStart={2}
        colSpan={6}
        colStart={7}
        className="flex h-full items-center mr-10 text-xs leading-[175%]"
      >
        <p
          className="leading-[175%]"
          dangerouslySetInnerHTML={{ __html: textThree[2] }}
        ></p>
      </GridItem>
    </GridContainer>
  );
}
