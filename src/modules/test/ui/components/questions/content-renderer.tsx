"use client";

import { parseQuestionContent } from "../../../utils";
import { RichText } from "../rich-text";

interface ContentRendererProps {
  contentJSONString: string;
  className?: string;
}

export const ContentRenderer = ({
  contentJSONString,
  className,
}: ContentRendererProps) => {
  const { text, isRichText } = parseQuestionContent(contentJSONString);

  if (isRichText) {
    // Render as rich text using TipTap
    return (
      <RichText content={JSON.parse(contentJSONString)} className={className} />
    );
  } else {
    // Render as simple text
    return <span className={className}>{text}</span>;
  }
};
