// TODO: Seperate helper functions from the main hook
// IDEA: Store all of the calculated values in the context

import { useContext } from "react";
import { TestContext } from "../contexts/test";
import { ComponentName } from "../types";

// Helper function to generate question numbers for a given range
const generateQuestionNumbers = (start: number, end: number): number[] => {
  return Array.from({ length: end - start + 1 }, (_, i) => start + i);
};

const sectionOrder: ComponentName[] = [
  "listening",
  "reading",
  "writing",
  "speaking",
];

export const useTest = () => {
  const context = useContext(TestContext);
  const {
    part,
    setPart,
    setGroupId,
    questionGroups,
    nextQuestionGroupId,
    previousQuestionGroupId,
    component,
    setComponent,
  } = context;

  const goToNextQuestionGroup = () => {
    if (nextQuestionGroupId) {
      setGroupIdWithPartUpdate(nextQuestionGroupId);
    }
  };

  const goToPreviousQuestionGroup = () => {
    if (previousQuestionGroupId) {
      setGroupIdWithPartUpdate(previousQuestionGroupId);
    }
  };

  // Enhanced setGroupId that also updates the part if needed
  const setGroupIdWithPartUpdate = (newGroupId: string) => {
    // Find the group to get its questions
    const targetGroup = questionGroups.find((group) => group.id === newGroupId);

    if (targetGroup && targetGroup.questions.length > 0) {
      // Get the part from the first question in the group
      const newPart = targetGroup.questions[0].part;

      // Update both groupId and part if they're different
      setGroupId(newGroupId);
      if (newPart !== part) {
        setPart(newPart);
      }
    } else {
      // Fallback: just update groupId
      setGroupId(newGroupId);
    }
  };

  const finishComponent = () => {
    const nextComponent =
      sectionOrder[sectionOrder.indexOf(component as ComponentName) + 1];
    if (nextComponent) {
      setComponent(nextComponent);
    }
  };

  return {
    ...context,
    goToNextQuestionGroup,
    goToPreviousQuestionGroup,
    setGroupIdWithPartUpdate,
    generateQuestionNumbers,
    finishComponent,
  };
};
