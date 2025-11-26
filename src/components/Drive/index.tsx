// components/Drive.tsx
import GridContainer, { GridItem } from "@/components/GridContainer";

type DriveProps = {
  title: string;
  text: string;
};

export default function Drive({ title, text }: DriveProps) {
  return (
    <GridContainer rows={2} cols={12} textMiddle={false}>
      <GridItem rowStart={1} colSpan={12} colStart={1}>
        <h3 className="text-lg-title leading-[95%] text-[#737373] relative lg:right-3">
          {title}
        </h3>
      </GridItem>

      <GridItem
        rowStart={2}
        colEnd={10}
        colStart={1}
        className="h-full flex items-center mb-6"
      >
        <p className="text-[3.75vw] leading-[100%] text-[#737373] z-90 relative right-1">
          {text}
        </p>
      </GridItem>
    </GridContainer>
  );
}
