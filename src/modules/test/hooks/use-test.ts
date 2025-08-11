// TODO: Seperate helper functions from the main hook
// IDEA: Store all of the calculated values in the context

import { useRouter } from "next/navigation";
import { useContext, useMemo } from "react";
import { TestContext } from "../contexts/test";
import { ComponentName } from "../types";

// Helper function to generate question numbers for a given range
const generateQuestionNumbers = (start: number, end: number): number[] => {
  return Array.from({ length: end - start + 1 }, (_, i) => start + i);
};

const componentOrder: ComponentName[] = [
  "listening",
  "reading",
  "writing",
  "speaking",
];

export const useTest = () => {
  const router = useRouter();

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
    testComponents,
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
    const currentIndex = componentOrder.indexOf(component as ComponentName);
    const nextComponent = componentOrder[currentIndex + 1];

    if (nextComponent) {
      // Set the next component
      setComponent(nextComponent);

      // Find the next component's structure
      const nextTestComponent = context.testComponents.find(
        (tc) => tc.name === nextComponent,
      );

      if (nextTestComponent && nextTestComponent.parts.length > 0) {
        // Get the first part
        const firstPart = nextTestComponent.parts[0];
        setPart(firstPart.name);

        // Get the first group ID from the first part
        if (firstPart.groups.length > 0) {
          setGroupId(firstPart.groups[0].id);
        }
      }

      return true; // Component was finished successfully
    }

    return false; // No more components to go to
  };

  const finishTest = () => {
    router.push(`/tests/1/review`);
  };

  const switchToComponent = (newComponent: ComponentName) => {
    setComponent(newComponent);

    // Find the first part and groupId for the new component
    const targetComponent = testComponents.find(
      (tc) => tc.name === newComponent,
    );
    if (targetComponent && targetComponent.parts.length > 0) {
      const firstPart = targetComponent.parts[0];
      setPart(firstPart.name);

      if (firstPart.groups.length > 0) {
        setGroupId(firstPart.groups[0].id);
      }
    }
  };

  const isLastComponent = useMemo(() => {
    if (testComponents.length === 0) return true;

    // Check if current component is the last one (testComponents already filtered to only include components with questions)
    const lastComponent = testComponents[testComponents.length - 1];
    return lastComponent.name === component;
  }, [component, testComponents]);

  return {
    ...context,
    goToNextQuestionGroup,
    goToPreviousQuestionGroup,
    setGroupIdWithPartUpdate,
    generateQuestionNumbers,
    finishComponent,
    isLastComponent,
    finishTest,
    switchToComponent,
  };
};
