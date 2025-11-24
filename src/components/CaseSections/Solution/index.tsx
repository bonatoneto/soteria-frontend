import GridContainer, { GridItem } from "@/components/GridContainer";
import Image from "next/image";
import { SectionProps } from "../types";

export default function SolutionSection({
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
        className="lg:col-span-4! lg:col-end-5!"
      >
        <h2 className="text-4xl md:text-lg-text leading-lg-text relative z-40">
          {title}
        </h2>
      </GridItem>
      <GridItem
        rowStart={2}
        colSpan={12}
        colStart={1}
        className="flex h-full items-center 2xl:col-start-3! 2xl:col-span-3! mb-6 lg:col-start-1! lg:col-span-4!"
      >
        <p
          className="text-sm-text leading-sm-text"
          dangerouslySetInnerHTML={{ __html: text || "" }}
        ></p>
      </GridItem>
      <GridItem
        rowStart={1}
        rowEnd={2}
        colStart={1}
        colEnd={13}
        className="flex h-full object-center object-cover lg:col-start-6! lg:col-span-12! lg:row-end-3! 2xl:col-start-7! lg:mb-24 -mr-4 md:-mr-12"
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
