"use client";

import { parseQuestionContent } from "../../../types";
import { RichText } from "../rich-text";

interface ContentRendererProps {
  contentJSONstring: string;
  className?: string;
}

export const ContentRenderer = ({
  contentJSONstring,
  className,
}: ContentRendererProps) => {
  const { text, isRichText } = parseQuestionContent(contentJSONstring);

  if (isRichText) {
    // Render as rich text using TipTap
    return (
      <RichText content={JSON.parse(contentJSONstring)} className={className} />
    );
  } else {
    // Render as simple text
    return <span className={className}>{text}</span>;
  }
};
