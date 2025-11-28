import GridContainer, { GridItem } from "@/components/GridContainer";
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
    <GridContainer
      rows={2}
      cols={24}
      textMiddle={false}
      cover={cover}
      coverType="image"
      coverOpacity={0.5}
    >
      <GridItem rowStart={1} colSpan={7} colStart={1}>
        <h2 className="text-[3.75rem] w-full leading-lg-text whitespace-nowrap md:text-lg-title md:leading-lg-title relative z-40">
          {title}
        </h2>
      </GridItem>
      <GridItem
        rowStart={2}
        colStart={1}
        colEnd={22}
        className="flex h-full items-center mb-4 md:col-end-13! xl:col-end-16!"
      >
        <p
          className="text-xs leading-[125%] md:text-[3.75vw] md:leading-[100%] md:col-end-11! mb-4 relative right-1.5"
          dangerouslySetInnerHTML={{ __html: description || "" }}
        ></p>
      </GridItem>
      <GridItem
        rowStart={2}
        colStart={16}
        colEnd={24}
        className="hidden md:flex h-full xl:col-start-19! ml-4"
      >
        <div className="flex gap-6">
          <span className="text-rp-text leading-rp-text mt-6 whitespace-nowrap relative right-4">
            o que fizemos
          </span>
          <ul className="text-rp-text leading-rp-text mt-6">
            {whatWeDid.map((item, index) => (
              <Fragment key={`${item}-${index}`}>
                <li>{item}</li>
                <br />
              </Fragment>
            ))}
          </ul>
        </div>
      </GridItem>
      {/* <GridItem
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
      </GridItem> */}
    </GridContainer>
  );
}
