import Image from "next/image";
import GridContainer, { GridItem } from "../CasesPreview/GridContainer";
import AnimatedNumber from "./AnimatedNumber";

type NumberItem = {
  number: string;
  description: string;
  colSpan: number;
  rowStart: number;
  colStart: number;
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
    <GridContainer cols={10} rows={2} textMiddle={false}>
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

      {numbers.map((item, index) => (
        <GridItem
          key={index}
          rowStart={item.rowStart}
          colSpan={item.colSpan}
          colStart={item.colStart}
          className="flex items-center h-full"
        >
          <div className="flex flex-col items-center gap-6">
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
      ))}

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
