// IDEA: Store all of the calculated values in the context

import { flatMap, groupBy } from "lodash-es";
import { useContext, useMemo } from "react";
import { TestContext } from "../contexts";

// Helper function to generate question numbers for a given range
const generateQuestionNumbers = (start: number, end: number): number[] => {
  return Array.from({ length: end - start + 1 }, (_, i) => start + i);
};

export const useTest = () => {
  const context = useContext(TestContext);
  const {
    test,
    setTest,
    component,
    setComponent,
    part,
    setPart,
    groupId,
    setGroupId,
  } = context;

  const parts = useMemo(() => {
    return Object.entries(groupBy(test.questions, "part")).map(
      ([part, questions]) => {
        return {
          name: part,
          questions,
        };
      },
    );
  }, [test.questions]);

  const activePart = useMemo(() => {
    return parts.find((p) => p.name === part.toString());
  }, [parts, part]);

  const questionGroups = useMemo(() => {
    return flatMap(parts, (part) =>
      Object.entries(groupBy(part.questions, "groupId")).map(
        ([groupId, questions]) => {
          const group = test.groups?.find((group) => group.id === groupId);
          return {
            ...group,
            questions,
          };
        },
      ),
    );
  }, [parts, test.groups, groupId]);

  const activeQuestionGroup = useMemo(() => {
    return questionGroups.find((group) => group.id === groupId);
  }, [questionGroups, groupId]);

  const nextQuestionGroupId = useMemo(() => {
    const currentQuestionIndex = questionGroups.findIndex(
      (group) => group.id === groupId,
    );
    if (currentQuestionIndex === questionGroups.length - 1) return null;
    return questionGroups[currentQuestionIndex + 1]?.id;
  }, [questionGroups, groupId]);

  const previousQuestionGroupId = useMemo(() => {
    const currentQuestionIndex = questionGroups.findIndex(
      (group) => group.id === groupId,
    );
    if (currentQuestionIndex === 0) return null;
    return questionGroups[currentQuestionIndex - 1]?.id;
  }, [questionGroups, groupId]);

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

  // Generate question numbers for all questions in all parts
  const questionNumbers = useMemo(() => {
    return parts.map((part) => ({
      name: part.name,
      questions: part.questions.map((question) => ({
        ...question,
        questionNumbers: generateQuestionNumbers(question.start, question.end),
      })),
    }));
  }, [parts]);

  return {
    ...context,
    parts,
    activePart,
    questionGroups,
    activeQuestionGroup,
    nextQuestionGroupId,
    previousQuestionGroupId,
    goToNextQuestionGroup,
    goToPreviousQuestionGroup,
    setGroupIdWithPartUpdate,
    questionNumbers,
    generateQuestionNumbers,
  };
};
