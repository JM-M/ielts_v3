import { useTest } from "@/modules/test/hooks/use-test";
import { CompletionType, CompletionValueType } from "@/modules/test/types";

const completionValueTypeText: Record<CompletionValueType, string> = {
  one_word: "one word",
  one_word_and_or_number: "one word and/or number",
  no_more_than_two_words: "no more than two words",
  no_more_than_two_words_and_or_number: "no more than two words and/or number",
};

interface CompletionInstruction {
  completionType?: CompletionType;
  completionValueType?: CompletionValueType;
}

export const CompletionInstruction = ({
  completionType,
  completionValueType,
}: CompletionInstruction) => {
  const { component, activePart } = useTest();
  const { start, end } = activePart || {};

  const contentType = component === "reading" ? "reading passage" : "audio";
  const rule = completionValueTypeText[completionValueType || "one_word"];

  return (
    <div className="space-y-2">
      <p>Complete the {completionType || "notes"} below.</p>
      <p>
        Choose <span className="font-semibold uppercase">{rule}</span> from the{" "}
        {contentType} for each answer.
      </p>
      <p>
        Choose your answers in the boxes {start} to {end} on your answer sheet.
      </p>
    </div>
  );
};
