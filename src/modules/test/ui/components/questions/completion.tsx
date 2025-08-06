import { Question } from "@/modules/test/types";
import { RichText } from "../rich-text";
import { Numbering } from "./numbering";

interface CompletionProps {
  question: Question;
}

export const Completion = ({ question }: CompletionProps) => {
  const { start, end } = question;
  return (
    <div>
      <Numbering start={start} end={end} />
      <RichText
        content={{
          type: "doc",
          content: [
            {
              type: "paragraph",
              content: [{ type: "text", text: "Hello, world!" }],
            },
          ],
        }}
      />
    </div>
  );
};
