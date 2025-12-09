import GridContainer, { GridItem } from "@/components/GridContainer";
import { useDividers } from "@/contexts/DividersContext";
import { motion } from "framer-motion";

type HeroProps = {
  text: string;
  cover: string;
}

export default function Hero({ text, cover }: HeroProps) {
  const { hasPlayedIntro } = useDividers();

  return (
    <GridContainer
      cover={cover}
      coverType="video"
      cols={12}
      rows={2}
      coverOpacity={1}
      visible={hasPlayedIntro}
    >
      <GridItem className="flex items-center col-span-9 lg:col-span-3 lg:col-start-3 mt-10">
        <motion.p
          className="text-rp-text leading-[120%] m-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: hasPlayedIntro ? 1 : 0 }}
          transition={{ duration: 0.8, ease: "easeInOut", delay: 0.2 }}
          dangerouslySetInnerHTML={{ __html: text || "" }}
        >
        </motion.p>
      </GridItem>
    </GridContainer>
  );
}
