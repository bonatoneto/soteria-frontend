import GridContainer, { GridItem } from "../CasesPreview/GridContainer";

type DriveProps = {
  title: string;
  text: string;
};

export default function Drive({ title, text }: DriveProps) {
  return (
    <GridContainer rows={2} cols={12} textMiddle={false}>
      <GridItem rowStart={1} colSpan={12} colStart={1}>
        <h3 className="text-[10rem] leading-40">{title}</h3>
      </GridItem>
      <GridItem rowStart={2} colSpan={11} colEnd={10} colStart={1} className="h-full flex items-center mb-6">
        <p className="text-[5rem] leading-18">
          {text}
        </p>
      </GridItem>
    </GridContainer>
  );
}
