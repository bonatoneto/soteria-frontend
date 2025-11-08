import Link from "next/link";
import { MouseEvent, useRef, useState } from "react";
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
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setMousePosition({ x, y });
  };

  return (
    <Link href={`/cases/${uid}`}>
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        className="relative"
      >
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

        {/* View component that follows cursor */}
        <div
          className="pointer-events-none absolute z-50"
          style={{
            left: mousePosition.x,
            top: mousePosition.y,
            transform: 'translate(-50%, -50%)',
          }}
        >
          <View />
        </div>
      </div>
    </Link>
  );
}
