import { Question } from "../../../types";
import { ContentRenderer } from "./content-renderer";
import { Numbering } from "./numbering";

interface CompletionProps {
  question: Question;
}

export const Completion = ({ question }: CompletionProps) => {
  const { start, end, contentJSONString } = question;
  return (
    <div>
      <Numbering start={start} end={end} />
      <ContentRenderer contentJSONString={contentJSONString} />
    </div>
  );
};
