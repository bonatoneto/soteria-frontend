import GridContainer, {
  GridItem,
} from "@/components/CasesPreview/GridContainer";
import Image from "next/image";
import { SectionProps } from "../types";

export default function HighlightsSection({
  title,
  text,
  coverImage,
}: SectionProps) {
  return (
    <GridContainer rows={2} cols={12} textMiddle={false}>
      <GridItem rowStart={1} colSpan={3} colStart={1} colEnd={3}>
        <h2 className="text-lg-title leading-lg-title">{title}</h2>
      </GridItem>
      <GridItem
        rowStart={2}
        colSpan={3}
        colStart={7}
        className="flex h-full items-center"
      >
        <p
          className="text-sm-text leading-sm-text"
          dangerouslySetInnerHTML={{ __html: text || ""}}
        ></p>
      </GridItem>
      <GridItem
        rowStart={1}
        rowEnd={1}
        colStart={7}
        colEnd={13}
        className="flex h-full object-center object-cover"
      >
        <Image
          width={648}
          height={985}
          src={coverImage}
          alt={title}
          className="object-cover h-full w-full"
        />
      </GridItem>
    </GridContainer>
  );
}
