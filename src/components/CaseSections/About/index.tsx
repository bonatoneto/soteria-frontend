"use client";

import GridContainer, { GridItem } from "@/components/GridContainer";
import RichText from "@/components/RichText";
import { useDividers } from "@/contexts/DividersContext";
import { BlocksContent } from "@strapi/blocks-react-renderer";
import { cubicBezier, motion } from "framer-motion";

const easeExpo = cubicBezier(0.22, 1, 0.36, 1);

const containerStagger = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      ease: easeExpo,
      duration: 0.4,
      staggerChildren: 0.1,
      delayChildren: 0.5,
    },
  },
};

const itemFadeUp = {
  hidden: { opacity: 0, y: 16, filter: "blur(4px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      ease: easeExpo,
      duration: 0.6,
    },
  },
};

type AboutSectionProps = {
  title: string;
  description?: string;
  whatWeDid?: string;
  whatWeDidList: BlocksContent;
  cover?: string;
};

export default function AboutSection({
  title,
  description,
  whatWeDid,
  whatWeDidList,
  cover,
}: AboutSectionProps) {
  const { hasPlayedIntro } = useDividers();

  return (
    <GridContainer
      rows={2}
      cols={24}
      textMiddle={false}
      cover={cover}
      coverType="image"
      coverOpacity={0.5}
    >
      <motion.div
        variants={containerStagger}
        initial="hidden"
        animate={hasPlayedIntro ? "show" : "hidden"}
        style={{ display: "contents" }}
      >
        <GridItem rowStart={1} colSpan={7} colStart={1}>
          <motion.h1
            variants={itemFadeUp}
            className="text-[3.75rem] w-full leading-lg-text whitespace-nowrap md:text-lg-title md:leading-lg-title relative z-40"
          >
            {title || ""}
          </motion.h1>
        </GridItem>
        <GridItem
          rowStart={2}
          colStart={1}
          colEnd={22}
          className="flex h-full items-center mb-4 md:col-end-13! xl:col-end-16!"
        >
          <motion.p
            variants={itemFadeUp}
            className="text-xs leading-[125%] md:text-[3.75vw] md:leading-[100%] md:col-end-11! mb-4 relative right-1.5"
            dangerouslySetInnerHTML={{ __html: description || "" }}
          ></motion.p>
        </GridItem>
        <GridItem
          rowStart={2}
          colStart={16}
          colEnd={24}
          className="hidden md:flex h-full xl:col-start-19! ml-4"
        >
          <motion.div variants={itemFadeUp} className="flex gap-6">
            <span className="text-rp-text leading-rp-text mt-6 whitespace-nowrap relative right-4">
              {whatWeDid || ""}
            </span>
            <RichText
              className="text-rp-text leading-rp-text mt-6"
              content={whatWeDidList || ""}
            ></RichText>
          </motion.div>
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
      </motion.div>
    </GridContainer>
  );
}
