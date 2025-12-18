import type { BlocksContent } from "@strapi/blocks-react-renderer";
import { BlocksRenderer } from "@strapi/blocks-react-renderer";
import { forwardRef } from "react";

interface RichTextProps {
  content?: BlocksContent | null;
  className?: string;
  style?: React.CSSProperties;
}

const RichText = forwardRef<HTMLDivElement, RichTextProps>(
  ({ content, className = "", style }, ref) => {
    if (!content || !Array.isArray(content) || content.length === 0) {
      return null;
    }

    return (
      <div ref={ref} className={className} style={style}>
        <BlocksRenderer content={content} />
      </div>
    );
  }
);

RichText.displayName = "RichText";

export default RichText;
