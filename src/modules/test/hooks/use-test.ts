// TODO: Seperate helper functions from the main hook
// IDEA: Store all of the calculated values in the context

import { useContext, useMemo } from "react";
import { TestContext } from "../contexts/test";
import { ComponentName } from "../types";
import { useTestApi } from "./use-test-api";

// Helper function to generate question numbers for a given range
const generateQuestionNumbers = (start: number, end: number): number[] => {
  return Array.from({ length: end - start + 1 }, (_, i) => start + i);
};

export const useTest = () => {
  const context = useContext(TestContext);
  const {
    test,
    part,
    setPart,
    setGroupId,
    questionId,
    questionGroups,
    nextQuestionGroupId,
    previousQuestionGroupId,
    component,
    setComponent,
    testComponents,
    setQuestionId,
    setQuestionNumber,
    activeQuestion,
    activeQuestionGroup,
    setTestStatus,
    componentQuestionNumbers,
  } = context;

  const { scoreTestMutation } = useTestApi();

  const goToNextQuestion = () => {
    const { questions = [] } = activeQuestionGroup || {};
    const currentQuestionIndex = questions.findIndex(
      (q) => q.id === activeQuestion?.id,
    );

    const isLastGroupQuestion = currentQuestionIndex === questions.length - 1;
    if (isLastGroupQuestion) {
      goToNextQuestionGroup();
    } else {
      const nextQuestionIndex = currentQuestionIndex + 1;
      const nextQuestion = questions[nextQuestionIndex];
      if (nextQuestion) {
        setQuestionId(nextQuestion.id);
      }
    }
  };

  // Sync the question ID and number with the group ID
  const syncQuestionWithGroup = (groupId: string) => {
    const targetGroup = questionGroups.find((group) => group.id === groupId);
    if (targetGroup) {
      const groupFirstQuestion = targetGroup.questions[0];
      if (
        questionId &&
        !targetGroup.questions.map((q) => q.id).includes(questionId)
      ) {
        setQuestionId(groupFirstQuestion.id);
        setQuestionNumber(groupFirstQuestion.start);
      }
    }
  };

  const goToNextQuestionGroup = () => {
    if (nextQuestionGroupId) {
      setGroupIdAndSyncContext(nextQuestionGroupId);
      syncQuestionWithGroup(nextQuestionGroupId);
    }
  };

  const goToPreviousQuestionGroup = () => {
    if (previousQuestionGroupId) {
      setGroupIdAndSyncContext(previousQuestionGroupId);
      syncQuestionWithGroup(previousQuestionGroupId);
    }
  };

  // Enhanced setGroupId that also updates the component, part, and questionId
  const setGroupIdAndSyncContext = (newGroupId: string) => {
    setGroupId(newGroupId);

    // Find the group to get its questions
    const targetGroup = questionGroups.find((group) => group.id === newGroupId);

    const newComponent = targetGroup?.component;
    if (newComponent && newComponent !== component) {
      setComponent(newComponent);
    }

    const newPart = targetGroup?.part;
    if (newPart && newPart !== part) {
      setPart(newPart);
    }

    // const firstQuestion = targetGroup?.questions[0];
    // const shouldUpdateQuestionId =
    //   firstQuestion?.id &&
    //   targetGroup?.questions.length &&
    //   !targetGroup?.questions.map((q) => q.id).includes(questionId as string);

    // if (shouldUpdateQuestionId) {
    //   setQuestionId(firstQuestion.id);
    // }
  };

  const setQuestionIdAndSyncContext = (newQuestionId: string) => {
    setQuestionId(newQuestionId);

    // Find the group to get its questions
    const question = test?.questions.find((q) => q.id === newQuestionId);
    const groupId = question?.groupId;
    if (groupId) {
      setGroupIdAndSyncContext(groupId);
    }
  };

  const setQuestionNumberAndSyncContext = (newQuestionNumber: number) => {
    const questionId = componentQuestionNumbers.find(
      (q) => q.number === newQuestionNumber,
    )?.questionId;
    if (questionId) {
      setQuestionNumber(newQuestionNumber);
      setQuestionIdAndSyncContext(questionId);
    }
  };

  const finishComponent = () => {
    const componentNames: ComponentName[] = testComponents.map((tc) => tc.name);
    const currentIndex = componentNames.indexOf(component as ComponentName);
    const nextComponent = componentNames[currentIndex + 1];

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
          setGroupIdAndSyncContext(firstPart.groups[0].id);
        }

        // Get the first question ID from the first part
        if (firstPart.questions.length > 0) {
          setQuestionId(firstPart.questions[0].id);
        }

        // Get the first question number from the first part
        if (firstPart.questions.length > 0) {
          setQuestionNumber(firstPart.questions[0].start);
        }
      }

      return true; // Component was finished successfully
    } else {
      // If this is the last component, finish the test.
      // There's nothing else to do once you have finished the last component.
      finishTest();
    }

    return false; // No more components to go to
  };

  const finishTest = () => {
    setTestStatus("finished");
    scoreTestMutation.mutate();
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
        setGroupIdAndSyncContext(firstPart.groups[0].id);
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
    goToNextQuestion,
    goToNextQuestionGroup,
    goToPreviousQuestionGroup,
    setQuestionIdAndSyncContext,
    setGroupIdAndSyncContext,
    setQuestionNumberAndSyncContext,
    generateQuestionNumbers,
    finishComponent,
    finishTest,
    switchToComponent,
    isLastComponent,
  };
};
