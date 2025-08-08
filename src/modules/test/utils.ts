// Utility function to create simple text content
export const createSimpleTextContent = (text: string): string => {
  return JSON.stringify({
    type: "doc",
    content: [
      {
        type: "paragraph",
        content: [{ type: "text", text }],
      },
    ],
  });
};

// Utility function to parse content safely
export const parseQuestionContent = (
  contentJSONstring: string,
): { text: string; isRichText: boolean } => {
  try {
    const parsed = JSON.parse(contentJSONstring);
    // Check if it's a TipTap document structure
    if (parsed.type === "doc" && Array.isArray(parsed.content)) {
      // Extract plain text from TipTap JSON
      const extractText = (node: any): string => {
        if (node.type === "text") return node.text || "";
        if (node.content && Array.isArray(node.content)) {
          return node.content.map(extractText).join("");
        }
        return "";
      };

      const text = extractText(parsed);
      return { text, isRichText: true };
    }
    // Fallback for plain text
    return { text: contentJSONstring, isRichText: false };
  } catch {
    // If JSON parsing fails, treat as plain text
    return { text: contentJSONstring, isRichText: false };
  }
}; 