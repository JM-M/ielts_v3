"use client";

import { cn } from "@/lib/utils";
import { JSONContent } from "@tiptap/core";
import StarterKit from "@tiptap/starter-kit";
import { renderToReactElement } from "@tiptap/static-renderer";
import { useMemo } from "react";
import { useQuestionContext } from "../../../../hooks/use-question-context";
import {
  BlankComponent,
  BlankExtension,
  SelectComponent,
  SelectExtension,
} from "./plugins";
import { enrichContentWithQuestionNumbers } from "./utils";

interface RichTextProps {
  content: JSONContent;
  className?: string;
}

export const RichText = ({ content, className }: RichTextProps) => {
  const { question } = useQuestionContext();

  // Memoize the enriched content to avoid unnecessary re-computations
  const enrichedContent = useMemo(() => {
    const { enrichedContent: enriched } = enrichContentWithQuestionNumbers(
      content,
      question.start,
    );
    return enriched;
  }, [content, question.start]);

  return (
    <div className={cn("leading-relaxed", className)}>
      {renderToReactElement({
        extensions: [StarterKit, BlankExtension, SelectExtension],
        options: {
          nodeMapping: {
            blank: BlankComponent,
            select: SelectComponent,
          },
        },
        content: enrichedContent,
      })}
    </div>
  );
};
