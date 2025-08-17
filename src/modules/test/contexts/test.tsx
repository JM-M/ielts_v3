import { flatMap, groupBy } from "lodash-es";
import { createContext, useEffect, useMemo, useState } from "react";
import { useTestApi } from "../hooks/use-test-api";
import {
  ComponentName,
  ComponentQuestionNumber,
  Question,
  QuestionGroupWithQuestions,
  SpeakingPhase,
  Test,
  TestComponent,
  TestPart,
  TestStatus,
} from "../types";
import { createComponentParts, createTestComponents } from "../utils";

export const TestContext = createContext({
  test: null as Test | null,
  setTest: (test: Test) => {},
  component: null as ComponentName | null,
  setComponent: (component: ComponentName) => {},
  part: null as string | null,
  setPart: (part: string) => {},
  groupId: null as string | null,
  setGroupId: (groupId: string) => {},
  questionId: null as string | null,
  setQuestionId: (questionId: string) => {},
  questionNumber: null as number | null,
  setQuestionNumber: (questionNumber: number) => {},
  componentParts: [] as TestPart[],
  activePart: null as TestPart | null,
  questionGroups: [] as QuestionGroupWithQuestions[],
  activeQuestionGroup: null as QuestionGroupWithQuestions | null,
  activeQuestion: null as Question | null,
  nextQuestionGroupId: null as string | null,
  previousQuestionGroupId: null as string | null,
  componentQuestionNumbers: [] as ComponentQuestionNumber[],
  testComponents: [] as TestComponent[],
  speakingPhase: "examiner" as SpeakingPhase,
  setSpeakingPhase: (phase: SpeakingPhase) => {},
  testStatus: "not_started" as TestStatus,
  setTestStatus: (status: TestStatus) => {},
});

export const TestProvider = ({ children }: { children: React.ReactNode }) => {
  const [test, setTest] = useState<Test | null>(null);
  const [component, setComponent] = useState<ComponentName | null>(null);
  const [part, setPart] = useState<string | null>(null);
  const [groupId, setGroupId] = useState<string | null>(null);
  const [questionId, setQuestionId] = useState<string | null>(null);
  const [questionNumber, setQuestionNumber] = useState<number | null>(null);
  const [speakingPhase, setSpeakingPhase] = useState<SpeakingPhase>("examiner");
  const [testStatus, setTestStatus] = useState<TestStatus>("not_started");

  const { constructTestQuery } = useTestApi();

  useEffect(() => {
    if (constructTestQuery.data) {
      setTest(constructTestQuery.data);
    }
  }, [constructTestQuery.data]);

  // Get the represented by questions in this test
  const testComponents = useMemo(() => {
    if (!test) return [];
    return createTestComponents(test);
  }, [test]);

  // Initialize
  useEffect(() => {
    if (testComponents.length > 0) {
      const firstComponent = testComponents[0];
      const firstPart = firstComponent?.parts[0];
      const firstGroup = firstPart?.groups[0];
      const firstQuestion = firstPart?.questions[0];

      if (firstComponent?.name) {
        setComponent(firstComponent.name as ComponentName);
      }
      if (firstPart?.name) {
        setPart(firstPart.name);
      }
      if (firstGroup?.id) {
        setGroupId(firstGroup.id);
      }
      if (firstQuestion?.id) {
        setQuestionId(firstQuestion.id);
      }
      if (firstQuestion?.start) {
        setQuestionNumber(firstQuestion.start);
      }
      // TODO: Consider only doing this after the first question
      // is answered or when the first question group is presented.
      setTestStatus("in_progress");
    }
  }, [testComponents, setComponent, setPart, setGroupId, setTestStatus]);

  const componentQuestions = useMemo(() => {
    return (
      test?.questions.filter((question) => question.component === component) ||
      []
    );
  }, [test?.questions, component]);

  const componentGroups = useMemo(() => {
    return test?.groups.filter((group) => group.component === component) || [];
  }, [test?.groups, component]);

  // Calculate parts from test questions
  const componentParts: TestPart[] = useMemo(() => {
    return createComponentParts(componentQuestions, componentGroups);
  }, [componentQuestions, componentGroups]);

  // Find active part
  const activePart = useMemo(() => {
    return componentParts.find((p) => part && p.name === part) || null;
  }, [componentParts, part]);

  // Calculate question groups
  const questionGroups = useMemo(() => {
    return flatMap(componentParts, (part) =>
      Object.entries(groupBy(part.questions, "groupId")).map(
        ([groupId, questions]) => {
          const group = componentGroups?.find((group) => group.id === groupId);
          return {
            ...group,
            questions,
          } as QuestionGroupWithQuestions;
        },
      ),
    );
  }, [componentParts, componentGroups, groupId]);

  // Find active question group
  const activeQuestionGroup = useMemo(() => {
    return questionGroups.find((group) => group.id === groupId) || null;
  }, [questionGroups, groupId]);

  // Sync the active question, part and component with the questionGroups
  useEffect(() => {
    const { questions = [] } = activeQuestionGroup || {};
    const groupFirstQuestion = questions[0] as Question | undefined;

    const shouldUpdateComponent =
      activeQuestionGroup?.component &&
      component !== activeQuestionGroup?.component;
    if (shouldUpdateComponent) {
      setComponent(activeQuestionGroup.component);
    }

    const shouldUpdatePart =
      activeQuestionGroup?.part && part !== activeQuestionGroup.part;
    if (shouldUpdatePart) {
      setPart(activeQuestionGroup.part);
    }

    const questionIds = questions?.map((q) => q.id);
    const shouldUpdateQuestionId =
      groupFirstQuestion?.id && !questionIds.includes(questionId as string);
    if (shouldUpdateQuestionId) {
      // setQuestionId(groupFirstQuestion.id);
    }
  }, [
    activeQuestionGroup,
    component,
    part,
    questionId,
    setComponent,
    setPart,
    setQuestionId,
  ]);

  // Find active question
  const activeQuestion = useMemo(() => {
    return test?.questions.find((q) => q.id === questionId) || null;
  }, [test?.questions, questionId]);

  // Calculate next question group ID
  const nextQuestionGroupId = useMemo(() => {
    const currentQuestionIndex = questionGroups.findIndex(
      (group) => group.id === groupId,
    );
    if (currentQuestionIndex === questionGroups.length - 1) return null;
    return questionGroups[currentQuestionIndex + 1]?.id || null;
  }, [questionGroups, groupId]);

  // Calculate previous question group ID
  const previousQuestionGroupId = useMemo(() => {
    const currentQuestionIndex = questionGroups.findIndex(
      (group) => group.id === groupId,
    );
    if (currentQuestionIndex === 0) return null;
    return questionGroups[currentQuestionIndex - 1]?.id || null;
  }, [questionGroups, groupId]);

  // Component question numbers - flattened array of all question numbers in the component

  const componentQuestionNumbers = useMemo(() => {
    if (
      !component ||
      !componentParts.length ||
      !test?.questions.length ||
      !test?.groups.length
    )
      return [];

    const componentQuestionNumbers: ComponentQuestionNumber[] = [];

    const componentQuestions = test.questions.filter(
      (question) => question.component === component,
    );

    componentQuestions.forEach((question) => {
      const group = test.groups.find((group) => group.id === question.groupId);

      if (!group) return;

      if (question.start !== question.end) {
        // Create objects for each number in the range
        for (let i = question.start; i <= question.end; i++) {
          const number = i;
          componentQuestionNumbers.push({
            number,
            questionId: question.id,
            groupId: question.groupId,
            part: group.part,
          });
        }
      } else {
        // Single question - create one object
        componentQuestionNumbers.push({
          number: question.start,
          questionId: question.id,
          groupId: question.groupId,
          part: group.part,
        });
      }
    });

    return componentQuestionNumbers;
  }, [test?.questions, test?.groups, component]);

  const contextValue = {
    // State
    test,
    setTest,
    component,
    setComponent,
    part,
    setPart,
    groupId,
    setGroupId,
    questionId,
    setQuestionId,
    questionNumber,
    setQuestionNumber,
    speakingPhase,
    setSpeakingPhase,
    testStatus,
    setTestStatus,
    // Other stuff
    componentParts,
    activePart,
    questionGroups,
    activeQuestionGroup,
    activeQuestion,
    nextQuestionGroupId,
    previousQuestionGroupId,
    componentQuestionNumbers,
    testComponents,
  };

  return (
    <TestContext.Provider value={contextValue}>{children}</TestContext.Provider>
  );
};
