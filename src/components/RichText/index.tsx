import type { BlocksContent } from "@strapi/blocks-react-renderer";
import { BlocksRenderer } from "@strapi/blocks-react-renderer";

interface RichTextProps {
  content?: BlocksContent | null;
  className?: string;
}

export default function RichText({ content, className = "" }: RichTextProps) {
  if (!content || !Array.isArray(content) || content.length === 0) {
    return null;
  }

  return (
    <div className={className}>
      <BlocksRenderer content={content} />
    </div>
  );
}
