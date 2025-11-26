import GridContainer, { GridItem } from "@/components/GridContainer";
import Image from "next/image";
import { SectionProps } from "../types";

export default function KeyMoments({ title, text, coverImage }: SectionProps) {
  return (
    <GridContainer rows={2} cols={12} textMiddle={false}>
      <GridItem
        rowStart={1}
        colSpan={8}
        colStart={1}
        colEnd={8}
      >
        <h2 className="relative right-1.5 lg:right-3.5 z-40 text-6xl md:text-lg-title leading-lg-title">
          {title}
        </h2>
      </GridItem>
      <GridItem
        rowStart={2}
        colSpan={12}
        colStart={1}
        className="flex h-full items-center mb-6 lg:col-span-5! lg:col-start-3! lg:pl-2.5 2xl:col-start-3! 2xl:col-end-6! mr-24"
      >
        <p
          className="text-rp-text leading-rp-text text-basic-gray-02"
          dangerouslySetInnerHTML={{ __html: text || "" }}
        ></p>
      </GridItem>
      <GridItem
        rowStart={1}
        rowEnd={2}
        colStart={1}
        colEnd={13}
        className="flex h-full object-center object-cover lg:col-start-8! lg:col-end-13! lg:row-start-1! lg:row-end-3! -mr-4 md:-mr-12 lg:mb-18"
      >
        <Image
          width={1920}
          height={1080}
          src={coverImage}
          alt={title}
          className="object-cover h-full w-full"
          unoptimized
          priority
        />
      </GridItem>
    </GridContainer>
  );
}
