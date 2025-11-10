import Link from "next/link";
import GridContainer from "./GridContainer";
import View from "./View";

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
      <Link href={`/cases/${uid}`}>
        <div className="relative">
          <GridContainer cover={cover}>
            <h2
              className="flex items-end text-[10rem] col-span-2 col-start-1 leading-40 text-[#C6C4C4]"
              style={{ paddingLeft: 12 }}
            >
              {title}
            </h2>
            <p className="col-span-2 col-start-5 row-start-2 flex items-center">
              {text}
            </p>
          </GridContainer>
        </div>
      </Link>
      <View />
    </>
  );
}
