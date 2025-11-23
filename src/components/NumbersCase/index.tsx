import Image from "next/image";
import GridContainer, { GridItem } from "@/components/GridContainer";
import AnimatedNumber from "./AnimatedNumberCase";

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
};

export default function NumbersCase({
  titleContent,
  numbers = [],
  coverImage,
}: NumbersProps) {
  return (
    <GridContainer cols={12} rows={2} textMiddle={false}>
      <GridItem
        colSpan={titleContent.colSpan}
        rowStart={titleContent.rowStart}
        colStart={1}
        className={`lg:col-span-${titleContent.colSpan}! lg:col-start-${titleContent.colStart}! flex items-center`}
      >
        <h3 className="relative text-6xl md:text-lg-title leading-lg-title whitespace-nowrap">
          {titleContent.title}
        </h3>
      </GridItem>

      <GridItem
        rowStart={2}
        colStart={1}
        colEnd={13}
        className="flex flex-wrap h-full gap-6 2xl:hidden justify-center items-center content-center"
      >
        {numbers.map((item, index) => (
          <div
            className="flex flex-wrap items-center gap-2 text-center flex-1 self-start  w-full max-w-[200px] sm:max-w-[400px]"
            key={`${index}-${item.description}`}
          >
            <AnimatedNumber
              value={item.number}
              className="flex justify-center text-6xl leading-[120%] md:text-[120px] md:leading-[100%]"
              delay={index * 1000}
            />
            <p className="leading-sm-text px-0">{item.description}</p>
          </div>
        ))}
      </GridItem>

      {numbers[0] && (
        <GridItem
          rowStart={numbers[0].rowStart}
          colStart={numbers[0].colStart}
          colEnd={numbers[0].colEnd}
          className={`hidden 2xl:flex items-center h-full justify-center w-full`}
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
          className="hidden 2xl:flex items-center h-full justify-center w-full"
        >
          <div className="flex flex-col items-center gap-6 text-center">
            <AnimatedNumber
              value={numbers[1].number}
              className="text-[120px] leading-[100%]"
              delay={1000}
            />
            <p className="leading-sm-text h-24 mx-5">
              {numbers[1].description}
            </p>
          </div>
        </GridItem>
      )}

      {numbers[2] && (
        <GridItem
          rowStart={numbers[2].rowStart}
          colStart={numbers[2].colStart}
          colEnd={numbers[2].colEnd}
          className="hidden 2xl:flex items-center h-full justify-center w-full"
        >
          <div className="flex flex-col items-center gap-6 text-center">
            <AnimatedNumber
              value={numbers[2].number}
              className="text-[120px] leading-[100%]"
              delay={2000}
            />
            <p className="leading-sm-text h-24 mx-5">
              {numbers[2].description}
            </p>
          </div>
        </GridItem>
      )}

      {coverImage && (
        <GridItem
          rowStart={1}
          colStart={1}
          colEnd={13}
          className={`flex h-full object-center object-cover lg:mb-8 -mr-4 md:-mr-12 lg:col-start-${
            coverImage.colStart
          }! lg:col-end-${coverImage.colStart + coverImage.colSpan}!`}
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
