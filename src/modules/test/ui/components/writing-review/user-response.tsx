import { useContext } from "react";
import { AnswerContext } from "../../../contexts/answers";
import { useTest } from "../../../hooks/use-test";
import { RichText } from "../rich-text";

export const UserResponse = () => {
  const { getAnswersForQuestion } = useContext(AnswerContext)!;
  const { activeQuestionGroup } = useTest();

  const question = activeQuestionGroup?.questions[0];
  const answers = question ? getAnswersForQuestion(question.id) : [];

  // Get the first answer (writing questions typically have one answer)
  const userAnswer = answers[0];

  // Default content if no answer is found
  const defaultContent = {
    type: "doc",
    content: [
      {
        type: "paragraph",
        content: [
          {
            type: "text",
            text: "No response submitted yet.",
          },
        ],
      },
    ],
  };

  // If there's no answer, show default message
  if (!userAnswer || !userAnswer.value) {
    return <RichText content={defaultContent} />;
  }

  // Parse the user's response - it could be a string or string array
  let responseText = "";
  if (Array.isArray(userAnswer.value)) {
    responseText = userAnswer.value.join(" ");
  } else {
    responseText = userAnswer.value;
  }

  // Create content structure for the user's response
  const content = {
    type: "doc",
    content: [
      {
        type: "paragraph",
        content: [
          {
            type: "text",
            text: responseText,
          },
        ],
      },
    ],
  };

  return <RichText content={content} />;
};
