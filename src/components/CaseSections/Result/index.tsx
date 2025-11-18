import GridContainer, {
  GridItem,
} from "@/components/GridContainer";
import Image from "next/image";
import { SectionProps } from "../types";

export default function ResultSection({
  title,
  text,
  coverImage,
}: SectionProps) {
  return (
    <GridContainer rows={2} cols={12} textMiddle={false}>
      <GridItem rowStart={1} colSpan={4} colStart={1} colEnd={4}>
        <h2 className="text-lg-text leading-lg-text">{title}</h2>
      </GridItem>
      <GridItem
        rowStart={2}
        colSpan={5}
        colStart={7}
        className="flex h-full items-center 2xl:col-span-3! 2xl:col-start-7!"
      >
        <p
          className="text-sm-text leading-sm-text mb-12"
          dangerouslySetInnerHTML={{ __html: text || "" }}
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
