"use client";

import { RichTextViewer } from "@/components/shared/rich-text";
import { ExtensionContext } from "@/components/shared/rich-text/types";
import { JSONContent } from "@tiptap/core";
import { useAnswerHelpers, useAnswers } from "../../../hooks/use-answers";
import { useQuestionContext } from "../../../hooks/use-question-context";
import { useResultHelpers } from "../../../hooks/use-result-helpers";
import { useTest } from "../../../hooks/use-test";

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
  const {
    mode,
    questionNumber: currentQuestionNumber,
    setQuestionNumber,
  } = useTest();
  const { question } = useQuestionContext();
  const { getAnswer } = useAnswers();
  const { setCompletionAnswer, isAnswerCorrect } = useAnswerHelpers();
  const { getQuestionAnswerKey } = useResultHelpers();

  // Create context for the shared components
  const context: ExtensionContext = {
    mode: mode as "test" | "review",
    questionId: question.id,
    onQuestionFocus: setQuestionNumber,
    getAnswer: (questionId, questionNumber) =>
      getAnswer(questionId, questionNumber),
    setAnswer: setCompletionAnswer,
    isAnswerCorrect: (questionId, questionNumber) =>
      isAnswerCorrect(questionId, questionNumber),
    getAnswerKey: getQuestionAnswerKey,
  };

  return (
    <RichTextViewer
      content={content}
      className={className}
      highlights={highlights}
      context={context}
      questionStart={question.start}
    />
  );
};
