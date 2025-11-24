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
        <h3 className="text-[clamp(3.75rem,8vw,10rem)] leading-[clamp(3.75rem,8vw,10rem)] text-[#737373]">
          {title}
        </h3>
      </GridItem>

      <GridItem
        rowStart={2}
        colSpan={11}
        colEnd={10}
        colStart={1}
        className="h-full flex items-center mb-6"
      >
        <p className="text-[clamp(1.75rem,3.5vw,5rem)] leading-[clamp(1.75rem,3.5vw,5rem)] text-[#737373] z-90">
          {text}
        </p>
      </GridItem>
    </GridContainer>
  );
}
