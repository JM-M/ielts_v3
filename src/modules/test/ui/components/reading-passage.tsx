import { useTest } from "../../hooks/use-test";
import { RichText } from "./rich-text";

export const ReadingPassage = () => {
  const { test, mode, part, questionId, questionNumber } = useTest();
  const isTestMode = mode === "test";
  const { passages = [], passageSegmentHighlights = [] } = test || {};
  const passage = passages.find((p) => p.part === part);

  const highlights = passageSegmentHighlights.filter(
    (highlight) =>
      highlight.questionId === questionId &&
      highlight.questionNumber === questionNumber,
  );

  if (!passage) return null;

  const { contentJSONString, title } = passage;

  return (
    <div>
      <h3 className="mb-3 text-center text-lg font-semibold">{title}</h3>
      <RichText
        content={JSON.parse(contentJSONString)}
        highlights={isTestMode ? [] : highlights}
      />
    </div>
  );
};
