import { JSONContent } from "@tiptap/react";

// Helper function to recursively enrich content with question numbers
export const enrichContentWithQuestionNumbers = (
  content: JSONContent,
  startNumber: number,
): { enrichedContent: JSONContent; nextNumber: number } => {
  if (!content) {
    return { enrichedContent: content, nextNumber: startNumber };
  }

  // Handle arrays of content
  if (Array.isArray(content)) {
    let currentNumber = startNumber;
    const enrichedArray = content.map((item) => {
      const result = enrichContentWithQuestionNumbers(item, currentNumber);
      currentNumber = result.nextNumber;
      return result.enrichedContent;
    });
    return { enrichedContent: enrichedArray, nextNumber: currentNumber };
  }

  // Handle objects with content property
  if (typeof content === "object" && content.content) {
    let currentNumber = startNumber;
    const enrichedContent = content.content.map((item: JSONContent) => {
      const result = enrichContentWithQuestionNumbers(item, currentNumber);
      currentNumber = result.nextNumber;
      return result.enrichedContent;
    });

    return {
      enrichedContent: { ...content, content: enrichedContent },
      nextNumber: currentNumber,
    };
  }

  // Handle blank and select nodes
  if (typeof content === "object" && content.type) {
    if (content.type === "blank" || content.type === "select") {
      return {
        enrichedContent: {
          ...content,
          attrs: {
            ...content.attrs,
            questionNumber: startNumber,
          },
        },
        nextNumber: startNumber + 1,
      };
    }
  }

  // For other nodes, just return as is
  return { enrichedContent: content, nextNumber: startNumber };
};

// Helper function to recursively enrich content with highlights
export const enrichContentWithHighlights = (
  content: JSONContent,
  highlights: Array<{
    startPos: number;
    endPos: number;
    nodePath: number[]; // Change to array of numbers
  }>,
  currentPath: number[] = [], // Track current node path as array
): JSONContent => {
  if (!content) {
    return content;
  }

  // Handle arrays of content
  if (Array.isArray(content)) {
    return content.map((item, index) =>
      enrichContentWithHighlights(item, highlights, [...currentPath, index]),
    );
  }

  // Handle objects with content property
  if (typeof content === "object" && content.content) {
    const processedContent = content.content.map(
      (item: JSONContent, index: number) =>
        enrichContentWithHighlights(item, highlights, [...currentPath, index]),
    );

    // Flatten the content array to handle cases where text nodes become arrays
    const flattenedContent = processedContent.flat();

    return {
      ...content,
      content: flattenedContent,
    };
  }

  // Handle text nodes - this is where we apply highlights
  if (typeof content === "object" && content.type === "text" && content.text) {
    const text = content.text;
    const enrichedContent: JSONContent[] = [];
    let currentPos = 0;

    // Filter highlights to only include those that match the current node path
    const matchingHighlights = highlights.filter(
      (highlight) =>
        // Compare arrays by checking length and each element
        highlight.nodePath.length === currentPath.length &&
        highlight.nodePath.every((val, index) => val === currentPath[index]),
    );

    // Sort matching highlights by start position
    const sortedHighlights = [...matchingHighlights].sort(
      (a, b) => a.startPos - b.startPos,
    );

    for (const highlight of sortedHighlights) {
      // If highlight starts after current position, add the text before it
      if (highlight.startPos > currentPos) {
        const beforeText = text.slice(currentPos, highlight.startPos);
        if (beforeText) {
          enrichedContent.push({ type: "text", text: beforeText });
        }
      }

      // Add the highlighted text
      const highlightedText = text.slice(highlight.startPos, highlight.endPos);
      if (highlightedText) {
        enrichedContent.push({
          type: "text",
          text: highlightedText,
          marks: [{ type: "highlight" }],
        });
      }

      currentPos = highlight.endPos;
    }

    // Add any remaining text after the last highlight
    if (currentPos < text.length) {
      const remainingText = text.slice(currentPos);
      if (remainingText) {
        enrichedContent.push({ type: "text", text: remainingText });
      }
    }

    // If we have enriched content, return it as an array
    if (enrichedContent.length > 0) {
      return enrichedContent;
    }
  }

  // For other nodes, just return as is
  return content;
};

// Helper function to convert TipTap JSONContent to plain text
export const jsonContentToPlainText = (
  content: JSONContent | JSONContent[],
): string => {
  if (!content) {
    return "";
  }

  // Handle arrays of content
  if (Array.isArray(content)) {
    return content.map((item) => jsonContentToPlainText(item)).join("");
  }

  // Handle objects with content property
  if (typeof content === "object" && content.content) {
    const textContent = jsonContentToPlainText(content.content);

    // Add appropriate line breaks based on node type
    switch (content.type) {
      case "paragraph":
        return textContent + "\n";
      case "heading":
        return textContent + "\n";
      case "listItem":
        return textContent + "\n";
      case "bulletList":
      case "orderedList":
        return textContent;
      case "blockquote":
        return textContent + "\n";
      default:
        return textContent;
    }
  }

  // Handle text nodes
  if (typeof content === "object" && content.type === "text" && content.text) {
    return content.text;
  }

  // Handle hard breaks
  if (typeof content === "object" && content.type === "hardBreak") {
    return "\n";
  }

  // For other nodes, return empty string
  return "";
};
