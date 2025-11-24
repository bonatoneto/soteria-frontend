import GridContainer, { GridItem } from "@/components/GridContainer";
import Image from "next/image";
import { SectionProps } from "../types";

export default function ProblemSection({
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
        className="lg:col-span-5! lg:col-end-6!"
      >
        <h2 className="text-4xl lg:text-lg-text leading-lg-text relative z-40">
          {title}
        </h2>
      </GridItem>
      <GridItem
        rowStart={2}
        colSpan={12}
        colStart={1}
        className="flex h-full items-center md:col-span-5! xl:col-span-3! xl:col-start-3!"
      >
        <p
          className="text-sm-text leading-sm-text mb-12"
          dangerouslySetInnerHTML={{ __html: text || "" }}
        ></p>
      </GridItem>
      {coverImage && (
        <GridItem
          rowStart={1}
          rowEnd={2}
          colStart={1}
          colEnd={13}
          className="flex h-full object-center object-cover xl:col-start-9! lg:row-end-3! lg:col-start-6! lg:col-end-13! lg:mb-24 -mr-4 md:-mr-12"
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
      )}
    </GridContainer>
  );
}
