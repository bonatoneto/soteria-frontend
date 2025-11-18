import Image from "next/image";
import GridContainer, { GridItem } from "@/components/GridContainer";
import AnimatedNumber from "./AnimatedNumber";

type NumberItem = {
  number: string;
  description: string;
  colSpan: number;
  rowStart: number;
  colStart: number;
  colEnd?: number;
  marginLeft?: string;
};

type NumbersProps = {
  titleContent: {
    title: string;
    colSpan: number;
    rowStart: number;
    colStart: number;
  };
  numbers?: NumberItem[];
  coverImage?: {
    src: string;
    alt: string;
    colSpan: number;
    rowStart: number;
    colStart: number;
  };
  variant: "primary" | "secondary";
  titleGray?: boolean;
};

export default function Numbers({
  titleContent,
  numbers = [],
  coverImage,
  titleGray,
}: NumbersProps) {
  return (
    <GridContainer cols={12} rows={2} textMiddle={false}>
      <GridItem
        colSpan={titleContent.colSpan}
        rowStart={titleContent.rowStart}
        colStart={titleContent.colStart}
      >
        <h3
          className={`text-[clamp(3.75rem,8vw,10rem)] leading-[clamp(3.75rem,8vw,9rem)] lg:whitespace-nowrap overflow-hidden ${
            titleGray ? "text-[#737373]" : ""
          }`}
        >
          {titleContent.title}
        </h3>
      </GridItem>

      {numbers[0] && (
        <GridItem
          rowStart={numbers[0].rowStart}
          colStart={numbers[0].colStart}
          colEnd={numbers[0].colEnd}
          className="flex items-center h-full justify-center w-full"
        >
          <div className="flex flex-col items-center gap-6 text-center">
            <AnimatedNumber
              value={numbers[0].number}
              className="text-[120px] leading-[100%]"
              delay={0}
            />
            <p className="leading-sm-text h-24 mx-12">
              {numbers[0].description}
            </p>
          </div>
        </GridItem>
      )}

      {numbers[1] && (
        <GridItem
          rowStart={numbers[1].rowStart}
          colStart={numbers[1].colStart}
          colEnd={numbers[1].colEnd}
          className="flex items-center h-full justify-center w-full"
        >
          <div className="flex flex-col items-center gap-6 text-center">
            <AnimatedNumber
              value={item.number}
              className={`text-[clamp(3.75rem,7rem,10rem)] leading-[clamp(3.75rem,7rem,10rem)] ${
                titleGray ? "text-[#737373]" : ""
              }`}
              delay={index * 1000}
            />
            <p
              className={`text-sm-text leading-sm-text h-24 ${
                item.marginLeft
              }  ${titleGray ? "text-[#737373]" : ""}`}
            >
              {item.description}
            </p>
          </div>
        </GridItem>
      )}

      {coverImage && (
        <GridItem
          rowStart={coverImage.rowStart}
          colStart={coverImage.colStart}
          colEnd={coverImage.colStart + coverImage.colSpan}
          className="flex h-full object-center object-cover"
        >
          <Image
            width={648}
            height={985}
            src={coverImage.src}
            alt={coverImage.alt}
            className="object-cover h-full w-full"
          />
        </GridItem>
      )}
    </GridContainer>
  );
}
