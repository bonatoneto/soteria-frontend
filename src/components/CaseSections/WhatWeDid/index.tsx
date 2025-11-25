import GridContainer, { GridItem } from "@/components/GridContainer";
import { Fragment } from "react/jsx-runtime";

export default function WhatWeDidSection({
  whatWeDid,
}: {
  whatWeDid: string[];
}) {
  return (
    <GridContainer textMiddle={false}>
      <GridItem rowStart={1} colSpan={4} colStart={1} className="">
        <h2 className="text-6xl leading-[100%] md:text-[14.8vh] md:leading-[95%]">
          0 que fizemos?
        </h2>
      </GridItem>
      <GridItem
        rowStart={2}
        colSpan={4}
        colStart={1}
        className="flex h-full items-center mb-4"
      >
        <ul className="text-lg leading-5 mt-6">
          {whatWeDid.map((item, index) => (
            <Fragment key={`${item}-${index}`}>
              <li>{item}</li>
              <br />
            </Fragment>
          ))}
        </ul>
      </GridItem>
    </GridContainer>
  );
}
