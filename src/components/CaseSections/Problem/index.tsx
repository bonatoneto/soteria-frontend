import GridContainer, { GridItem } from "@/components/GridContainer";
import Image from "next/image";
import { SectionProps } from "../types";

export default function ProblemSection({
  title,
  text,
  coverImage,
  invertBoxesImages,
}: SectionProps) {

  console.log(invertBoxesImages);
  
  return (
    <GridContainer rows={2} cols={12} textMiddle={false}>
      <GridItem
        rowStart={1}
        colSpan={12}
        colStart={1}
        className="lg:col-span-6! lg:col-end-7! lg:h-full lg:items-center lg:flex relative lg:top-6"
      >
        <h2
          className="text-4xl lg:text-[4.583vw] leading-[105%] relative z-40"
          dangerouslySetInnerHTML={{ __html: title || "" }}
        ></h2>
      </GridItem>
      <GridItem
        rowStart={2}
        colSpan={12}
        colStart={1}
        className="flex h-full items-center md:col-span-5! xl:col-span-4! xl:col-start-3! mr-16"
      >
        <p
          className="text-rp-text leading-rp-text mb-12"
          dangerouslySetInnerHTML={{ __html: text || "" }}
        ></p>
      </GridItem>
      {coverImage && (
        <GridItem
          rowStart={1}
          rowEnd={2}
          colStart={1}
          colEnd={13}
          className={`flex h-full object-center object-cover ${
            invertBoxesImages ? "lg:col-start-7!" : "lg:col-start-8!"
          } lg:row-end-3! lg:col-end-13! lg:mb-18 -mr-4 md:-mr-12`}
        >
          <Image
            width={808}
            height={1006}
            src={coverImage || ""}
            alt={title || ""}
            className="object-cover h-full w-full"
            unoptimized
            priority
          />
        </GridItem>
      )}
    </GridContainer>
  );
}
