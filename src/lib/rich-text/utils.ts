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

// Helper function to convert HTML string to TipTap JSONContent (browser version)
export const htmlToJsonContent = (html: string): JSONContent => {
  if (!html || html.trim() === "") {
    return {
      type: "doc",
      content: [
        {
          type: "paragraph",
          content: [],
        },
      ],
    };
  }

  // Create a temporary DOM element to parse HTML
  const tempDiv = document.createElement("div");
  tempDiv.innerHTML = html;

  // Convert DOM nodes to JSONContent
  const convertNode = (node: Node): JSONContent | null => {
    if (node.nodeType === Node.TEXT_NODE) {
      const text = node.textContent?.trim();
      return text ? { type: "text", text } : null;
    }

    if (node.nodeType === Node.ELEMENT_NODE) {
      const element = node as Element;
      const tagName = element.tagName.toLowerCase();

      // Convert child nodes
      const children: JSONContent[] = [];
      for (const child of Array.from(node.childNodes)) {
        const converted = convertNode(child);
        if (converted) {
          children.push(converted);
        }
      }

      // Handle different HTML tags
      switch (tagName) {
        case "p":
          return {
            type: "paragraph",
            content: children,
          };
        case "h1":
          return {
            type: "heading",
            attrs: { level: 1 },
            content: children,
          };
        case "h2":
          return {
            type: "heading",
            attrs: { level: 2 },
            content: children,
          };
        case "h3":
          return {
            type: "heading",
            attrs: { level: 3 },
            content: children,
          };
        case "h4":
          return {
            type: "heading",
            attrs: { level: 4 },
            content: children,
          };
        case "h5":
          return {
            type: "heading",
            attrs: { level: 5 },
            content: children,
          };
        case "h6":
          return {
            type: "heading",
            attrs: { level: 6 },
            content: children,
          };
        case "ul":
          return {
            type: "bulletList",
            content: children,
          };
        case "ol":
          return {
            type: "orderedList",
            content: children,
          };
        case "li":
          return {
            type: "listItem",
            content: children,
          };
        case "blockquote":
          return {
            type: "blockquote",
            content: children,
          };
        case "br":
          return {
            type: "hardBreak",
          };
        case "strong":
        case "b":
          return {
            type: "text",
            text: element.textContent || "",
            marks: [{ type: "bold" }],
          };
        case "em":
        case "i":
          return {
            type: "text",
            text: element.textContent || "",
            marks: [{ type: "italic" }],
          };
        case "u":
          return {
            type: "text",
            text: element.textContent || "",
            marks: [{ type: "underline" }],
          };
        case "s":
        case "strike":
          return {
            type: "text",
            text: element.textContent || "",
            marks: [{ type: "strike" }],
          };
        case "code":
          return {
            type: "text",
            text: element.textContent || "",
            marks: [{ type: "code" }],
          };
        case "mark":
        case "highlight":
          return {
            type: "text",
            text: element.textContent || "",
            marks: [{ type: "highlight" }],
          };
        case "div":
        case "span":
          // Check for special plugin attributes
          if (
            element.hasAttribute("data-editable-blank") &&
            element.getAttribute("data-editable-blank") === "true"
          ) {
            return {
              type: "blank",
            };
          }
          if (
            element.hasAttribute("data-selectable-dropdown") &&
            element.getAttribute("data-selectable-dropdown") === "true"
          ) {
            return {
              type: "select",
              attrs: {
                options: [], // Default empty options, can be populated if needed
              },
            };
          }
          // For regular div and span, just return the children without wrapping
          return children.length === 1
            ? children[0]
            : { type: "paragraph", content: children };
        default:
          // Check for special plugin attributes on any element
          if (
            element.hasAttribute("data-editable-blank") &&
            element.getAttribute("data-editable-blank") === "true"
          ) {
            return {
              type: "blank",
            };
          }
          if (
            element.hasAttribute("data-selectable-dropdown") &&
            element.getAttribute("data-selectable-dropdown") === "true"
          ) {
            return {
              type: "select",
              attrs: {
                options: [], // Default empty options, can be populated if needed
              },
            };
          }
          // For unknown tags, just return the text content
          return children.length > 0 ? children[0] : null;
      }
    }

    return null;
  };

  // Convert all child nodes
  const content: JSONContent[] = [];
  for (const child of Array.from(tempDiv.childNodes)) {
    const converted = convertNode(child);
    if (converted) {
      content.push(converted);
    }
  }

  // If no content was generated, create an empty paragraph
  if (content.length === 0) {
    content.push({
      type: "paragraph",
      content: [],
    });
  }

  return {
    type: "doc",
    content,
  };
};

// Helper function to convert HTML string to TipTap JSONContent (server-side version)
export const htmlToJsonContentServer = (html: string): JSONContent => {
  if (!html || html.trim() === "") {
    return {
      type: "doc",
      content: [
        {
          type: "paragraph",
          content: [],
        },
      ],
    };
  }

  // Simple regex-based HTML to JSONContent converter for server-side use
  const convertHtmlToJsonContent = (html: string): JSONContent[] => {
    const content: JSONContent[] = [];

    // Split by paragraph tags and process each
    const paragraphs = html.split(/<\/p>\s*<p[^>]*>/i);

    for (let i = 0; i < paragraphs.length; i++) {
      let paragraph = paragraphs[i];

      // Clean up paragraph tags
      if (i === 0) {
        paragraph = paragraph.replace(/^<p[^>]*>/i, "");
      }
      if (i === paragraphs.length - 1) {
        paragraph = paragraph.replace(/<\/p>$/i, "");
      }

      // Skip empty paragraphs
      if (!paragraph.trim()) continue;

      // Process the paragraph content
      const paragraphContent = processTextContent(paragraph);

      if (paragraphContent.length > 0) {
        content.push({
          type: "paragraph",
          content: paragraphContent,
        });
      }
    }

    return content;
  };

  const processTextContent = (text: string): JSONContent[] => {
    const content: JSONContent[] = [];

    // Handle different HTML tags
    const tagRegex = /<(\/?)([a-zA-Z][a-zA-Z0-9]*)[^>]*>/g;
    let lastIndex = 0;
    let match;

    while ((match = tagRegex.exec(text)) !== null) {
      const [fullMatch, isClosing, tagName] = match;
      const startIndex = match.index;

      // Add text before the tag
      if (startIndex > lastIndex) {
        const beforeText = text.slice(lastIndex, startIndex);
        if (beforeText.trim()) {
          content.push({ type: "text", text: beforeText });
        }
      }

      // Handle different tags
      if (!isClosing) {
        const endTagRegex = new RegExp(`</${tagName}>`, "i");
        const endMatch = endTagRegex.exec(text.slice(startIndex));

        if (endMatch) {
          const innerContent = text.slice(
            startIndex + fullMatch.length,
            startIndex + endMatch.index,
          );
          const processedInner = processInlineContent(
            innerContent,
            tagName.toLowerCase(),
          );

          if (processedInner) {
            content.push(processedInner);
          }

          // Update lastIndex to after the closing tag
          lastIndex = startIndex + endMatch.index + endMatch[0].length;
          tagRegex.lastIndex = lastIndex;
        } else {
          // Self-closing tag or no closing tag found
          lastIndex = startIndex + fullMatch.length;
        }
      } else {
        lastIndex = startIndex + fullMatch.length;
      }
    }

    // Add remaining text
    if (lastIndex < text.length) {
      const remainingText = text.slice(lastIndex);
      if (remainingText.trim()) {
        content.push({ type: "text", text: remainingText });
      }
    }

    return content;
  };

  const processInlineContent = (
    content: string,
    tagName: string,
  ): JSONContent | null => {
    const processed = processTextContent(content);

    if (processed.length === 0) return null;

    // Handle different inline tags
    switch (tagName) {
      case "strong":
      case "b":
        return {
          type: "text",
          text: content,
          marks: [{ type: "bold" }],
        };
      case "em":
      case "i":
        return {
          type: "text",
          text: content,
          marks: [{ type: "italic" }],
        };
      case "u":
        return {
          type: "text",
          text: content,
          marks: [{ type: "underline" }],
        };
      case "s":
      case "strike":
        return {
          type: "text",
          text: content,
          marks: [{ type: "strike" }],
        };
      case "code":
        return {
          type: "text",
          text: content,
          marks: [{ type: "code" }],
        };
      case "mark":
      case "highlight":
        return {
          type: "text",
          text: content,
          marks: [{ type: "highlight" }],
        };
      case "br":
        return { type: "hardBreak" };
      default:
        // For unknown tags, just return the text content
        return processed.length === 1
          ? processed[0]
          : {
              type: "text",
              text: content,
            };
    }
  };

  const content = convertHtmlToJsonContent(html);

  // If no content was generated, create an empty paragraph
  if (content.length === 0) {
    content.push({
      type: "paragraph",
      content: [],
    });
  }

  return {
    type: "doc",
    content,
  };
};
