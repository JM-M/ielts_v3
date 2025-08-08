"use client";

import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { JSONContent, Node } from "@tiptap/core";
import { ReactNodeViewRenderer } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { renderToReactElement } from "@tiptap/static-renderer";
import { useMemo } from "react";
import { useAnswerHelpers } from "../../../hooks/use-answers";
import { useQuestionContext } from "../../../hooks/use-question-context";

interface NodeProps {
  node: {
    attrs: {
      questionNumber?: number;
    };
  };
}

const SelectComponent = ({ node }: NodeProps) => {
  const { question } = useQuestionContext();
  const { getCompletionAnswer, setCompletionAnswer } = useAnswerHelpers();
  const questionNumber = node.attrs.questionNumber || 1;

  const currentAnswer = getCompletionAnswer(question.id, questionNumber);

  const handleValueChange = (value: string) => {
    setCompletionAnswer(question.id, questionNumber, value);
  };

  return (
    <Select value={currentAnswer} onValueChange={handleValueChange}>
      <SelectTrigger className="my-0.5 inline-flex !h-7">
        <SelectValue
          placeholder={<span className="font-semibold">{questionNumber}.</span>}
        />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="1">1</SelectItem>
        <SelectItem value="2">2</SelectItem>
        <SelectItem value="3">3</SelectItem>
      </SelectContent>
    </Select>
  );
};

const SelectExtension = Node.create({
  name: "select",
  group: "inline",
  inline: true,
  atom: true,
  addAttributes() {
    return {
      questionNumber: {
        default: 1,
      },
    };
  },
  addNodeView() {
    return ReactNodeViewRenderer(SelectComponent);
  },
});

const BlankComponent = ({ node }: NodeProps) => {
  const { question } = useQuestionContext();
  const { getCompletionAnswer, setCompletionAnswer } = useAnswerHelpers();
  const questionNumber = node.attrs.questionNumber || 1;

  const currentAnswer = getCompletionAnswer(question.id, questionNumber);

  const handleValueChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCompletionAnswer(question.id, questionNumber, e.target.value);
  };

  return (
    <Input
      className="my-0.5 inline-block h-7 min-w-[100px] text-center placeholder:font-semibold"
      placeholder={`${questionNumber}.`}
      value={currentAnswer || ""}
      onChange={handleValueChange}
      autoGrow
    />
  );
};

const BlankExtension = Node.create({
  name: "blank",
  group: "inline",
  inline: true,
  atom: true,
  addAttributes() {
    return {
      questionNumber: {
        default: 1,
      },
    };
  },
  addNodeView() {
    return ReactNodeViewRenderer(BlankComponent);
  },
});

interface RichTextProps {
  content: JSONContent;
  className?: string;
}

// Helper function to recursively enrich content with question numbers
const enrichContentWithQuestionNumbers = (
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
