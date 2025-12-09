import GridContainer, { GridItem } from "@/components/GridContainer";

export type ClientApresentationProps = {
  uid: string;
  name: string;
  case: {
    name: string;
  };
  overview: string;
  overviewCover?: {
    url: string;
  };
  coverType?: "image" | "video";
  coverOpacity?: number;
  descriptionLines?: string[];
};

export default function ClientApresentation({
  name,
  overview,
  case: categoryName,
  overviewCover,
  coverType,
  coverOpacity,
}: ClientApresentationProps) {
  const category = categoryName.name;

  return (
    <GridContainer
      rows={2}
      cols={12}
      textMiddle={false}
      coverType={coverType}
      cover={overviewCover?.url}
      coverOpacity={coverOpacity}
    >
      <GridItem colSpan={3} colStart={1} rowStart={1} colEnd={2}>
        <h3 className="text-[10rem] leading-36">{name}</h3>
      </GridItem>
      <GridItem rowStart={1} colSpan={4} colStart={9} colEnd={12}>
        <h4 className="text-lg leading-10">{category}</h4>
      </GridItem>
      <GridItem
        rowStart={2}
        colStart={9}
        colSpan={3}
        colEnd={11}
        className="flex items-center h-full"
      >
        <p>{overview}</p>
      </GridItem>
    </GridContainer>
  );
}
