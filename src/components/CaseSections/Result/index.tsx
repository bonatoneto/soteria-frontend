import GridContainer, { GridItem } from "@/components/GridContainer";
import Image from "next/image";
import { SectionProps } from "../types";

export default function ResultSection({
  title,
  text,
  coverImage,
}: SectionProps) {
  return (
    <GridContainer rows={2} cols={12} textMiddle={false}>
      <GridItem
        rowStart={1}
        colSpan={12}
        colStart={1}
        colEnd={12}
        className="lg:col-span-4! lg:col-start-1! lg:col-end-5!"
      >
        <h2 className="text-4xl md:text-lg-text leading-lg-text relative z-40">
          {title}
        </h2>
      </GridItem>
      <GridItem
        rowStart={2}
        colSpan={12}
        colStart={1}
        className="flex h-full items-center xl:col-span-3! xl:col-start-8!"
      >
        <p
          className="text-sm-text leading-sm-text mb-8"
          dangerouslySetInnerHTML={{ __html: text || "" }}
        ></p>
      </GridItem>
      <GridItem
        rowStart={1}
        rowEnd={1}
        colStart={1}
        colEnd={13}
        className="flex h-full object-center object-cover lg:row-end-1! lg:col-start-7! lg:col-end-13! lg:mb-8 -mr-4 md:-mr-12"
      >
        <Image
          width={648}
          height={985}
          src={coverImage}
          alt={title}
          className="object-cover h-full w-full opacity-60"
          unoptimized
          priority
        />
      </GridItem>
    </GridContainer>
  );
}
