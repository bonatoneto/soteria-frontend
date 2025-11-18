import GridContainer, { GridItem } from "@/components/GridContainer";
import Image from "next/image";
import { SectionProps } from "../types";

export default function KeyMoments({ title, text, coverImage }: SectionProps) {
  return (
    <GridContainer rows={2} cols={12} textMiddle={false}>
      <GridItem rowStart={1} colSpan={6} colStart={1} colEnd={6}>
        <h2 className="text-lg-title whitespace-nowrap leading-lg-title">{title}</h2>
      </GridItem>
      <GridItem
        rowStart={2}
        colSpan={3}
        colStart={3}
        className="flex h-full items-center mb-6"
      >
        <p
          className="text-sm-text leading-sm-text text-basic-gray-02"
          dangerouslySetInnerHTML={{ __html: text || "" }}
        ></p>
      </GridItem>
      <GridItem
        rowStart={1}
        rowEnd={3}
        colStart={9}
        colEnd={13}
        className="flex h-full object-center object-cover"
      >
        <Image
          width={1920}
          height={1080}
          src={coverImage}
          alt={title}
          className="object-cover h-full w-full"
        />
      </GridItem>
    </GridContainer>
  );
}
