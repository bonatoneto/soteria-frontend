import GridContainer, {
  GridItem,
} from "@/components/CasesPreview/GridContainer";
import { Fragment } from "react/jsx-runtime";

type AboutSectionProps = {
  title: string;
  description: string;
  whatWeDid: string[];
};

export default function AboutSection({
  title,
  description,
  whatWeDid,
}: AboutSectionProps) {
  return (
    <GridContainer rows={2} cols={12} textMiddle={false}>
      <GridItem rowStart={1} colSpan={7} colStart={1}>
        <h1 className="text-[14.8vh] leading-[95%]">{title}</h1>
      </GridItem>
      <GridItem
        rowStart={2}
        colSpan={9}
        colStart={1}
        colEnd={10}
        className="flex h-full items-center mb-4"
      >
        <p
          className="text-lg-text leading-lg-text"
          dangerouslySetInnerHTML={{ __html: description || "" }}
        ></p>
      </GridItem>
      <GridItem
        rowStart={2}
        colSpan={1}
        colStart={10}
        colEnd={11}
        className="flex h-full"
      >
        <span className="text-lg leading-5 mt-6">O que fizemos</span>
      </GridItem>
      <GridItem rowStart={2} colSpan={2} className="flex h-full">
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
