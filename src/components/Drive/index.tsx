// components/Drive.tsx
import GridContainer, { GridItem } from "../CasesPreview/GridContainer";

type DriveProps = {
  title: string;
  text: string;
};

export default function Drive({ title, text }: DriveProps) {
  return (
    <GridContainer rows={2} cols={12} textMiddle={false}>
      <GridItem rowStart={1} colSpan={12} colStart={1}>
        <h3 className="text-[14.815vh] leading-[14.815vh]">{title}</h3>
      </GridItem>

      <GridItem
        rowStart={2}
        colSpan={11}
        colEnd={10}
        colStart={1}
        className="h-full flex items-center mb-6"
      >
        <p className="text-[7.407vh] leading-[109%]">{text}</p>
      </GridItem>
    </GridContainer>
  );
}
