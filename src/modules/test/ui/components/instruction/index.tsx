import { useTest } from "../../../hooks/use-test";
import { CompletionInstruction } from "./completion";
import { MultipleMCQInstruction } from "./multiple_mcq";
import { SingleMCQInstruction } from "./single_mcq";
import { TrueFalseInstruction } from "./true_false";
import { YesNoInstruction } from "./yes_no";

export const Instruction = () => {
  const { activeQuestionGroup } = useTest();
  const { type, instruction, questions } = activeQuestionGroup || {};

  let instructionComponent;

  if (type === "true_false") {
    instructionComponent = <TrueFalseInstruction />;
  } else if (type === "yes_no") {
    instructionComponent = <YesNoInstruction />;
  } else if (type === "completion") {
    instructionComponent = (
      <CompletionInstruction
        completionType={instruction?.completionType}
        completionValueType={instruction?.completionValueType}
      />
    );
  } else if (type === "single_mcq") {
    const numberOfOptions = questions?.[0]?.options?.length || 0;
    instructionComponent = (
      <SingleMCQInstruction numberOfOptions={numberOfOptions} />
    );
  } else if (type === "multiple_mcq") {
    const numberOfOptions = questions?.[0]?.options?.length || 0;
    instructionComponent = (
      <MultipleMCQInstruction numberOfOptions={numberOfOptions} />
    );
  }

  return instructionComponent;
};
