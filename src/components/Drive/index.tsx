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
        <h3 className="text-[3.75rem] w-full leading-lg-text md:text-lg-title md:leading-lg-title relative text-[#737373] lg:right-3">
          {title}
        </h3>
      </GridItem>

      <GridItem
        rowStart={2}
        colEnd={13}
        colStart={1}
        className="h-full flex items-center mb-3 md:mb-6 md:col-end-10!"
      >
        <p className="text-[1.75rem] 3xl:text-[4.167vw] leading-[110%] lg:leading-[100%] text-[#737373] z-90 relative right-1">
          {text}
        </p>
      </GridItem>
    </GridContainer>
  );
}
