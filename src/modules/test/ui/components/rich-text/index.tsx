"use client";

import {
  enrichContentWithHighlights,
  enrichContentWithQuestionNumbers,
} from "@/lib/rich-text/utils";
import { cn } from "@/lib/utils";
import { JSONContent } from "@tiptap/core";
import Highlight from "@tiptap/extension-highlight";
import StarterKit from "@tiptap/starter-kit";
import { renderToReactElement } from "@tiptap/static-renderer";
import { useEffect, useMemo, useRef } from "react";
import { useQuestionContext } from "../../../hooks/use-question-context";
import {
  BlankComponent,
  BlankExtension,
  SelectComponent,
  SelectExtension,
} from "./plugins";

interface RichTextProps {
  content: JSONContent;
  className?: string;
  highlights?: Array<{
    startPos: number;
    endPos: number;
    nodePath: number[];
  }>;
}

export const RichText = ({
  content,
  className,
  highlights = [],
}: RichTextProps) => {
  const { question } = useQuestionContext();
  const containerRef = useRef<HTMLDivElement>(null);
  const previousHighlightsRef = useRef(highlights);

  // Memoize the enriched content to avoid unnecessary re-computations
  const enrichedContent = useMemo(() => {
    // First enrich with question numbers
    const { enrichedContent: enrichedWithNumbers } =
      enrichContentWithQuestionNumbers(content, question.start);

    // Then enrich with highlights if any
    if (highlights.length > 0) {
      return enrichContentWithHighlights(enrichedWithNumbers, highlights);
    }

    return enrichedWithNumbers;
  }, [content, question.start, highlights]);

  // Auto-scroll to first new highlight when highlights change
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
      // Add a small delay to ensure DOM has been updated
      const timeoutId = setTimeout(() => {
        if (!containerRef.current) return;

        // Find the first highlight element - TipTap renders highlights with mark class
        // Try multiple selectors to find highlighted text
        const firstHighlightElement =
          containerRef.current.querySelector("mark") ||
          containerRef.current.querySelector(
            "[data-type='text'][data-marks*='highlight']",
          ) ||
          containerRef.current.querySelector(".highlight") ||
          containerRef.current.querySelector("[class*='highlight']");

        if (firstHighlightElement) {
          // Check if the element is visible in the viewport
          const rect = firstHighlightElement.getBoundingClientRect();
          const margin = 50; // Add some margin for better UX
          const isVisible =
            rect.top >= -margin && rect.bottom <= window.innerHeight + margin;

          if (!isVisible) {
            // Find the closest scrollable parent (ScrollArea viewport)
            const scrollableParent =
              firstHighlightElement.closest(
                "[data-radix-scroll-area-viewport]",
              ) ||
              firstHighlightElement.closest(".overflow-auto") ||
              firstHighlightElement.closest(".overflow-scroll");

            if (scrollableParent) {
              // Scroll the parent container to show the highlight
              const parentRect = scrollableParent.getBoundingClientRect();
              const elementTop = rect.top - parentRect.top;
              const scrollTop = scrollableParent.scrollTop;

              scrollableParent.scrollTo({
                top: scrollTop + elementTop - parentRect.height / 2,
                behavior: "smooth",
              });
            } else {
              // Fallback to scrollIntoView if no scrollable parent found
              firstHighlightElement.scrollIntoView({
                behavior: "smooth",
                block: "center",
                inline: "nearest",
              });
            }
          }
        } else {
          // If no highlight element found, try again after a longer delay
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
          }, 500); // 500ms retry delay
        }
      }, 200); // Increased to 200ms delay to ensure DOM update

      // Cleanup function to clear timeout if component unmounts or highlights change again
      return () => clearTimeout(timeoutId);
    }

    // Update the previous highlights reference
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
            blank: BlankComponent,
            select: SelectComponent,
          },
        },
        content: enrichedContent,
      })}
    </div>
  );
};
