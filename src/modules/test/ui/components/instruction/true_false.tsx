import { useTest } from "../../../hooks/use-test";

export const TrueFalseInstruction = () => {
  const { activeQuestionGroup, component, activePart } = useTest();
  const { start, end } = activeQuestionGroup || {};

  return (
    <div className="space-y-2">
      <p>
        Do the following statements agree with the information given in{" "}
        {component === "reading" ? "Reading Passage " : "Section "}
        {activePart?.name}
      </p>
      <div>
        In boxes <span>{start}</span> to <span>{end}</span> on your answer
        sheet, Choose
      </div>
      <div className="space-y-2">
        <div className="flex flex-col sm:flex-row sm:items-start sm:gap-3">
          <span className="inline-block min-w-[80px] font-medium">TRUE</span>
          <span>if the statement agrees with the information</span>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-start sm:gap-3">
          <span className="inline-block min-w-[80px] font-medium">FALSE</span>
          <span>if the statement contradicts the information</span>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-start sm:gap-3">
          <span className="inline-block min-w-[80px] font-medium">
            NOT GIVEN
          </span>
          <span>if there is no information on this</span>
        </div>
      </div>
    </div>
  );
};
