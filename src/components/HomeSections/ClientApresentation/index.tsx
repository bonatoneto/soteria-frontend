import GridContainer, {
  GridItem,
} from "@/components/CasesPreview/GridContainer";

export type ClientApresentationProps = {
  uid: string;
  title: string;
  segment: string;
  description: string;
  coverImage?: string;
  coverType?: "image" | "video";
  coverOpacity?: number;
};

export default function ClientApresentation({
  title,
  segment,
  description,
  coverImage,
  coverType,
  coverOpacity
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
        <p>
          {description}
        </p>
      </GridItem>
    </GridContainer>
  );
}
