import GridContainer from "@/components/GridContainer";
import RichText from "@/components/RichText";
import { useDividers } from "@/contexts/DividersContext";
import { BlocksContent } from "@strapi/blocks-react-renderer";
import { cubicBezier, motion } from "framer-motion";

export const easeExpo = cubicBezier(0.22, 1, 0.36, 1);

export const containerStagger = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      ease: easeExpo,
      duration: 0.4,
      staggerChildren: 0.05,
      delayChildren: 1,
    },
  },
};

export const itemFadeUp = {
  hidden: { opacity: 0, y: 16, filter: "blur(4px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      ease: easeExpo,
      duration: 0.4,
    },
  },
};

export type HeroSectionProps = {
  title?: string;
  text?: BlocksContent;
  cover?: string;
  uid?: string;
};

export default function InitialPreview({
  title,
  text,
  cover,
}: HeroSectionProps) {
  const { hasPlayedIntro } = useDividers();

  return (
    <GridContainer
      cover={cover}
      coverType="video"
      cols={12}
      rows={2}
      coverOpacity={1}
      visible={hasPlayedIntro}
      textMiddle={false}
    >
      <motion.div
        variants={containerStagger}
        initial="hidden"
        animate={hasPlayedIntro ? "show" : "hidden"}
        className="col-span-12 row-span-2 grid grid-cols-subgrid grid-rows-subgrid"
      >
        <motion.h2
          variants={itemFadeUp}
          className="w-full flex items-end text-basic-off-white text-mb-lg-title md:text-lg-title col-span-12 leading-lg-title"
        >
          {title}
        </motion.h2>

        <motion.div
          variants={itemFadeUp}
          className="text-rp-text leading-rp-text mb-10 col-start-1 col-end-12 lg:col-start-7 2xl:col-start-9 row-start-2 row-end-3 place-self-center"
        >
          <RichText content={text} />
        </motion.div>
      </motion.div>
    </GridContainer>
  );
}
