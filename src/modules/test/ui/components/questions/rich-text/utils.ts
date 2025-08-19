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
