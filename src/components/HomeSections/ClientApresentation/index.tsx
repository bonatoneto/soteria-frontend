import GridContainer, { GridItem } from "@/components/GridContainer";

export type ClientApresentationProps = {
  uid: string;
  title: string;
  segment: string;
  about: {
    description: string;
  };
  coverImage?: string;
  coverType?: "image" | "video";
  coverOpacity?: number;
  descriptionLines?: string[];
};

export default function ClientApresentation({
  title,
  segment,
  about,
  coverImage,
  coverType,
  coverOpacity,
}: ClientApresentationProps) {
  return (
    <GridContainer
      rows={2}
      cols={12}
      textMiddle={false}
      coverType={coverType}
      cover={coverImage}
      coverOpacity={coverOpacity}
    >
      <GridItem colSpan={3} colStart={1} rowStart={1} colEnd={2}>
        <h3 className="text-[10rem] leading-36">{title}</h3>
      </GridItem>
      <GridItem rowStart={1} colSpan={4} colStart={9} colEnd={12}>
        <h4 className="text-lg leading-10">{segment}</h4>
      </GridItem>
      <GridItem
        rowStart={2}
        colStart={9}
        colSpan={3}
        colEnd={11}
        className="flex items-center h-full"
      >
        <p>{about.description}</p>
      </GridItem>
    </GridContainer>
  );
}
