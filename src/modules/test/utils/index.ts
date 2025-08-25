import { groupBy } from "lodash-es";
import {
  ComponentName,
  Question,
  QuestionGroup,
  Test,
  TestComponent,
  TestPart,
} from "../types";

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
  contentJSONString: string,
): { text: string; isRichText: boolean } => {
  try {
    const parsed = JSON.parse(contentJSONString);
    // Check if it's a TipTap document structure
    if (parsed.type === "doc" && Array.isArray(parsed.content)) {
      // Extract plain text from TipTap JSON
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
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
    return { text: contentJSONString, isRichText: false };
  } catch {
    // If JSON parsing fails, treat as plain text
    return { text: contentJSONString, isRichText: false };
  }
};

// Helper function to generate question numbers for a given range
export const generateQuestionNumbers = (
  start: number,
  end: number,
): number[] => {
  return Array.from({ length: end - start + 1 }, (_, i) => start + i);
};

// Helper function to create component parts structure
export const createComponentParts = (
  componentQuestions: Question[],
  componentGroups: QuestionGroup[],
): TestPart[] => {
  const questionGroupByPart = groupBy(componentGroups, "part");

  const questionGroupIds = componentQuestions.map(
    (question) => question.groupId,
  );

  return Object.entries(questionGroupByPart).map(([partName, groups]) => {
    const partQuestions = componentQuestions
      .filter((question) => questionGroupIds.includes(question.groupId))
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      .sort((a: any, b: any) => a.start - b.start);

    return {
      name: partName,
      groups,
      questions: partQuestions,
      start: groups[0]?.start || 0,
      end: groups[groups.length - 1]?.end || 0,
    };
  });
};

// Helper function to create full test component structure
export const createTestComponents = (test: Test): TestComponent[] => {
  const components: ComponentName[] = [
    "listening",
    "reading",
    "writing",
    "speaking",
  ];

  return components
    .map((componentName) => {
      const componentQuestions = test.questions.filter(
        (q) => q.component === componentName,
      );
      const componentGroups = test.groups.filter(
        (g) => g.component === componentName,
      );
      const parts = createComponentParts(componentQuestions, componentGroups);

      return {
        name: componentName,
        parts,
        start: parts.length > 0 ? parts[0].start : 0,
        end: parts.length > 0 ? parts[parts.length - 1].end : 0,
      };
    })
    .filter((component) => component.parts.length > 0); // Only include components with parts that have questions
};
