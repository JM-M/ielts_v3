import { Question } from "../../../types";
import { Numbering } from "./numbering";
import { ContentRenderer } from "./content-renderer";

interface CompletionProps {
  question: Question;
}

export const Completion = ({ question }: CompletionProps) => {
  const { start, end, contentJSONstring } = question;
  return (
    <div>
      <Numbering start={start} end={end} />
      <ContentRenderer contentJSONstring={contentJSONstring} />
    </div>
  );
};
