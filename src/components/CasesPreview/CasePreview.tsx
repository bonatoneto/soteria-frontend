"use client";

import GridContainer, { GridItem } from "@/components/GridContainer";
import { useDividers } from "@/contexts/DividersContext";
import { cubicBezier, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import View from "./View";

export type CasePreviewProps = {
  title?: string;
  text?: string;
  cover?: string;
  uid?: string;
};

const easeExpo = cubicBezier(0.22, 1, 0.36, 1);

const containerStagger = {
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

const itemFadeUp = {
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

export default function CasePreview({
  title,
  text,
  cover,
  uid,
}: CasePreviewProps) {
  const { hasPlayedIntro } = useDividers();
  const [isNearMenuButton, setIsNearMenuButton] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const menuButtonX = window.innerWidth - 48 - 48;
      const menuButtonY = 56;
      const menuButtonWidth = 48;
      const menuButtonHeight = 48;
      const proximityMargin = 48;

      const isNear =
        e.clientX >= menuButtonX - proximityMargin &&
        e.clientX <= menuButtonX + menuButtonWidth + proximityMargin &&
        e.clientY >= menuButtonY - proximityMargin &&
        e.clientY <= menuButtonY + menuButtonHeight + proximityMargin;

      setIsNearMenuButton(isNear);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <>
      <div className="hidden lg:block">
        <Link
          href={`/cases/${uid}`}
          className={isNearMenuButton ? "" : "cursor-none"}
        >
          <div className="relative">
            <GridContainer
              cover={cover}
              cols={12}
              rows={2}
              textMiddle={false}
              coverType="image"
              visible={hasPlayedIntro}
            >
              <motion.div
                variants={containerStagger}
                initial="hidden"
                animate={hasPlayedIntro ? "show" : "hidden"}
                style={{ display: "contents" }}
              >
                <GridItem rowStart={1} colSpan={7} colStart={1}>
                  <motion.h2
                    variants={itemFadeUp}
                    className="flex items-end text-lg-title leading-lg-title text-[#C6C4C4]"
                  >
                    {title}
                  </motion.h2>
                </GridItem>
                <GridItem
                  rowStart={2}
                  colSpan={3}
                  colStart={9}
                  className="flex h-full items-center"
                >
                  <motion.p
                    variants={itemFadeUp}
                    className="mb-12 text-rp-text leading-rp-text"
                  >
                    {text}
                  </motion.p>
                </GridItem>
              </motion.div>
            </GridContainer>
          </div>
        </Link>
        <View />
      </div>
      <div className="block lg:hidden">
        <div className="relative">
          <GridContainer
            cover={cover}
            cols={12}
            rows={2}
            textMiddle={false}
            coverOpacity={0.6}
            coverType="image"
            visible={hasPlayedIntro}
          >
            <motion.div
              variants={containerStagger}
              initial="hidden"
              animate={hasPlayedIntro ? "show" : "hidden"}
              style={{ display: "contents" }}
            >
              <GridItem rowStart={1} colSpan={2} colStart={1}>
                <motion.h2
                  variants={itemFadeUp}
                  className="flex items-end text-mb-lg-title leading-lg-title text-[#C6C4C4]"
                >
                  {title}
                </motion.h2>
              </GridItem>
              <GridItem
                rowStart={2}
                colStart={1}
                colEnd={9}
                className="flex h-full items-center"
              >
                <motion.div
                  variants={itemFadeUp}
                  className="flex flex-col gap-3 mb-[5%]"
                >
                  <p className="text-xs leading-sm-text">{text}</p>
                  <Link
                    href={`/cases/${uid}`}
                    className="flex items-center w-fit gap-2 text-base"
                  >
                    ver case
                    <Image
                      src="/assets/icons/top-right-arrow.svg"
                      alt="Top right arrow"
                      width={12}
                      height={12}
                    />
                  </Link>
                </motion.div>
              </GridItem>
            </motion.div>
          </GridContainer>
        </div>
      </div>
    </>
  );
}
