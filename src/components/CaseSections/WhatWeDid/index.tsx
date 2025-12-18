import GridContainer, { GridItem } from "@/components/GridContainer";
import RichText from "@/components/RichText";
import { BlocksContent } from "@strapi/blocks-react-renderer";

interface WhatWeDidSectionProps {
  whatWeDid?: string;
  whatWeDidList?: BlocksContent;
}

export default function WhatWeDidSection({
  whatWeDid,
  whatWeDidList,
}: WhatWeDidSectionProps) {
  return (
    <GridContainer textMiddle={false}>
      <GridItem rowStart={1} colSpan={4} colStart={1} className="">
        <h2 className="text-6xl leading-[100%] md:text-[14.8vh] md:leading-[95%]">
          {whatWeDid}
        </h2>
      </GridItem>
      <GridItem
        rowStart={2}
        colSpan={4}
        colStart={1}
        className="flex h-full items-center mb-4"
      >
        <RichText
          className="text-lg leading-5 mt-6"
          content={whatWeDidList}
        ></RichText>
      </GridItem>
    </GridContainer>
  );
}
