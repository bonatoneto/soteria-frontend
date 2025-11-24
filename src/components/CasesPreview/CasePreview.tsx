import Link from "next/link";
import GridContainer, { GridItem } from "@/components/GridContainer";
import View from "./View";
import Image from "next/image";

export type CasePreviewProps = {
  title: string;
  text: string;
  cover: string;
  uid: string;
};

export default function CasePreview({
  title,
  text,
  cover,
  uid,
}: CasePreviewProps) {
  return (
    <>
      <div className="hidden lg:block">
        <Link href={`/cases/${uid}`}>
          <div className="relative">
            <GridContainer
              cover={cover}
              cols={12}
              rows={2}
              textMiddle={false}
              coverOpacity={0.6}
              coverType="image"
            >
              <GridItem rowStart={1} colSpan={7} colStart={1}>
                <h2 className="flex items-end text-lg-title leading-lg-title text-[#C6C4C4]">
                  {title}
                </h2>
              </GridItem>
              <GridItem
                rowStart={2}
                colSpan={3}
                colStart={9}
                className="flex h-full items-center"
              >
                <p className="mb-12">{text}</p>
              </GridItem>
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
          >
            <GridItem rowStart={1} colSpan={2} colStart={1}>
              <h2 className="flex items-end text-mb-lg-title leading-lg-title text-[#C6C4C4]">
                {title}
              </h2>
            </GridItem>
            <GridItem
              rowStart={2}
              colSpan={11}
              colStart={1}
              className="flex h-full items-center"
            >
              <div className="flex flex-col gap-3 mb-[5%]">
                <p className="text-xs leading-sm-text">{text}</p>
                <Link
                  href={`/cases/${uid}`}
                  className="flex items-center gap-2 p-3 text-lg"
                >
                  Ver Case
                  <Image
                    src="/assets/icons/top-right-arrow.svg"
                    alt="Top right arrow"
                    width={12}
                    height={12}
                  />
                </Link>
              </div>
            </GridItem>
          </GridContainer>
        </div>
      </div>
    </>
  );
}
