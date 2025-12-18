import GridContainer, { GridItem } from "@/components/GridContainer";
import RichText from "@/components/RichText";
import { BlocksContent } from "@strapi/blocks-react-renderer";

export default function ManifestSection({ text }: { text: BlocksContent }) {
  return (
    <GridContainer cols={12}>
      <GridItem
        className="
          mb-2 col-start-1 row-start-2 col-span-11
          sm:col-start-1 md:mb-5
          lg:mb-10 md:col-span-4
          xl:col-start-9
        "
      >
        <div className="max-w-full text-left">
          <div className="space-y-2 2xl:space-y-3">
            <RichText
              content={text}
              className="text-rp-text leading-rp-text text-[#737373]"
            />
          </div>
        </div>
      </GridItem>
    </GridContainer>
  );
}
