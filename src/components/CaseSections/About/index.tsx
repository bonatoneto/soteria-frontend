import GridContainer, {
  GridItem,
} from "@/components/GridContainer";
import { Fragment } from "react/jsx-runtime";

type AboutSectionProps = {
  title: string;
  description: string;
  whatWeDid: string[];
  cover?: string;
};

export default function AboutSection({
  title,
  description,
  whatWeDid,
  cover,
}: AboutSectionProps) {
  return (
    <>
      <GridContainer
        rows={2}
        cols={12}
        textMiddle={false}
        cover={cover}
        coverType="image"
        coverOpacity={0.5}
      >
        <GridItem rowStart={1} colSpan={7} colStart={1}>
          <h2 className="text-[3.75rem] w-full leading-lg-text whitespace-nowrap md:text-lg-title md:leading-lg-title">
            {title}
          </h2>
        </GridItem>
        <GridItem
          rowStart={2}
          colStart={1}
          colEnd={12}
          className="flex h-full items-center mb-4 md:col-end-9!"
        >
          <p
            className="text-xs leading-[125%] md:text-lg-text md:leading-[100%]"
            dangerouslySetInnerHTML={{ __html: description || "" }}
          ></p>
        </GridItem>
        <GridItem
          rowStart={2}
          colSpan={1}
          colStart={9}
          colEnd={10}
          className="hidden md:flex h-full xl:col-start-10! xl:col-end-11!"
        >
          <span className="text-lg leading-5 mt-6 whitespace-nowrap">O que fizemos</span>
        </GridItem>
        <GridItem
          rowStart={2}
          colSpan={2}
          colStart={11}
          className="hidden md:flex h-full"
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
      {/* <GridContainer rows={2} cols={12} textMiddle={false}>
        <GridItem
          rowStart={2}
          colSpan={2}
          colStart={11}
          className="block md:hidden h-full"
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
      </GridContainer> */}
    </>
  );
}
