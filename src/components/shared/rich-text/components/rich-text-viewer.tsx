"use client";

import {
  enrichContentWithHighlights,
  enrichContentWithQuestionNumbers,
} from "@/lib/rich-text/utils";
import { cn } from "@/lib/utils";
import Highlight from "@tiptap/extension-highlight";
import StarterKit from "@tiptap/starter-kit";
import { renderToReactElement } from "@tiptap/static-renderer";
import { useEffect, useMemo, useRef } from "react";
import {
  BlankComponent,
  createBlankExtension,
  createSelectExtension,
  SelectComponent,
} from "../extensions";
import { ExtensionContext, RichTextEditorProps } from "../types";

interface RichTextViewerProps
  extends Omit<RichTextEditorProps, "editable" | "onUpdate"> {
  context?: ExtensionContext;
  questionStart?: number;
}

export const RichTextViewer = ({
  content,
  className,
  highlights = [],
  context,
  questionStart = 1,
}: RichTextViewerProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const previousHighlightsRef = useRef(highlights);

  // Create extensions with context
  const BlankExtension = createBlankExtension(() => (props: any) => (
    <BlankComponent {...props} context={context} />
  ));

  const SelectExtension = createSelectExtension(() => (props: any) => (
    <SelectComponent {...props} context={context} />
  ));

  const enrichedContent = useMemo(() => {
    const { enrichedContent: enrichedWithNumbers } =
      enrichContentWithQuestionNumbers(content, questionStart);

    if (highlights.length > 0) {
      return enrichContentWithHighlights(enrichedWithNumbers, highlights);
    }

    return enrichedWithNumbers;
  }, [content, questionStart, highlights]);

  // Auto-scroll to highlights logic (from your existing implementation)
  useEffect(() => {
    if (!containerRef.current || highlights.length === 0) return;

    const previousHighlights = previousHighlightsRef.current;
    const hasNewHighlights =
      highlights.length !== previousHighlights.length ||
      highlights.some(
        (highlight, index) =>
          !previousHighlights[index] ||
          highlight.startPos !== previousHighlights[index].startPos ||
          highlight.endPos !== previousHighlights[index].endPos ||
          JSON.stringify(highlight.nodePath) !==
            JSON.stringify(previousHighlights[index].nodePath),
      );

    if (hasNewHighlights) {
      const timeoutId = setTimeout(() => {
        if (!containerRef.current) return;

        const firstHighlightElement =
          containerRef.current.querySelector("mark") ||
          containerRef.current.querySelector(
            "[data-type='text'][data-marks*='highlight']",
          ) ||
          containerRef.current.querySelector(".highlight") ||
          containerRef.current.querySelector("[class*='highlight']");

        if (firstHighlightElement) {
          const rect = firstHighlightElement.getBoundingClientRect();
          const margin = 50;
          const isVisible =
            rect.top >= -margin && rect.bottom <= window.innerHeight + margin;

          if (!isVisible) {
            const scrollableParent =
              firstHighlightElement.closest(
                "[data-radix-scroll-area-viewport]",
              ) ||
              firstHighlightElement.closest(".overflow-auto") ||
              firstHighlightElement.closest(".overflow-scroll");

            if (scrollableParent) {
              const parentRect = scrollableParent.getBoundingClientRect();
              const elementTop = rect.top - parentRect.top;
              const scrollTop = scrollableParent.scrollTop;

              scrollableParent.scrollTo({
                top: scrollTop + elementTop - parentRect.height / 2,
                behavior: "smooth",
              });
            } else {
              firstHighlightElement.scrollIntoView({
                behavior: "smooth",
                block: "center",
                inline: "nearest",
              });
            }
          }
        } else {
          // Retry logic
          setTimeout(() => {
            if (!containerRef.current) return;

            const retryElement =
              containerRef.current.querySelector("mark") ||
              containerRef.current.querySelector(
                "[data-type='text'][data-marks*='highlight']",
              ) ||
              containerRef.current.querySelector(".highlight") ||
              containerRef.current.querySelector("[class*='highlight']");

            if (retryElement) {
              retryElement.scrollIntoView({
                behavior: "smooth",
                block: "center",
                inline: "nearest",
              });
            }
          }, 500);
        }
      }, 200);

      return () => clearTimeout(timeoutId);
    }

    previousHighlightsRef.current = highlights;
  }, [highlights]);

  return (
    <div ref={containerRef} className={cn("leading-relaxed", className)}>
      {renderToReactElement({
        extensions: [
          StarterKit,
          Highlight.configure({ multicolor: true }),
          BlankExtension,
          SelectExtension,
        ],
        options: {
          nodeMapping: {
            blank: (props: any) => (
              <BlankComponent {...props} context={context} />
            ),
            select: (props: any) => (
              <SelectComponent {...props} context={context} />
            ),
          },
        },
        content: enrichedContent,
      })}
    </div>
  );
};
