import { flatMap, groupBy } from "lodash-es";
import { createContext, useEffect, useMemo, useState } from "react";
import { INIT_TEST } from "../constants";
import {
  ComponentName,
  Question,
  QuestionGroupWithQuestions,
  SpeakingPhase,
  Test,
  TestComponent,
  TestPart,
  TestStatus,
} from "../types";

// Helper function to generate question numbers for a given range
const generateQuestionNumbers = (start: number, end: number): number[] => {
  return Array.from({ length: end - start + 1 }, (_, i) => start + i);
};

// Helper function to create component parts structure
const createComponentParts = (
  componentQuestions: any[],
  componentGroups: any[],
): TestPart[] => {
  // Group questions by part
  const questionsByPart = groupBy(componentQuestions, "part");

  return Object.entries(questionsByPart)
    .map(([partName, questions]) => {
      // Sort questions by start position
      const sortedQuestions = questions.sort(
        (a: any, b: any) => a.start - b.start,
      );

      // Find groups that belong to this part
      const partGroups = componentGroups.filter((group: any) => {
        // Check if any question in this part belongs to this group
        return sortedQuestions.some(
          (question: any) => question.groupId === group.id,
        );
      });

      return {
        name: partName,
        groups: partGroups,
        questions: sortedQuestions,
        start: sortedQuestions[0]?.start || 0,
        end: sortedQuestions[sortedQuestions.length - 1]?.end || 0,
      };
    })
    .sort((a, b) => a.start - b.start);
};

// Helper function to create full test component structure
const createTestComponents = (test: Test): TestComponent[] => {
  const components: ComponentName[] = [
    "listening",
    "reading",
    "writing",
    "speaking",
  ];

  return components
    .map((componentName) => {
      const componentQuestions = test.questions.filter(
        (q) => q.component === componentName,
      );
      const componentGroups = test.groups.filter(
        (g) => g.component === componentName,
      );
      const parts = createComponentParts(componentQuestions, componentGroups);

      return {
        name: componentName,
        parts,
        start: parts.length > 0 ? parts[0].start : 0,
        end: parts.length > 0 ? parts[parts.length - 1].end : 0,
      };
    })
    .filter((component) => component.parts.length > 0); // Only include components with parts that have questions
};

export const TestContext = createContext({
  test: INIT_TEST,
  setTest: (test: Test) => {},
  component: null as ComponentName | null,
  setComponent: (component: ComponentName) => {},
  part: null as string | null,
  setPart: (part: string) => {},
  groupId: null as string | null,
  setGroupId: (groupId: string) => {},
  questionId: null as string | null,
  setQuestionId: (questionId: string) => {},
  componentParts: [] as TestPart[],
  activePart: null as TestPart | null,
  questionGroups: [] as QuestionGroupWithQuestions[],
  activeQuestionGroup: null as QuestionGroupWithQuestions | null,
  activeQuestion: null as Question | null,
  nextQuestionGroupId: null as string | null,
  previousQuestionGroupId: null as string | null,
  questionNumbers: [] as any[],
  testComponents: [] as TestComponent[],
  speakingPhase: "examiner" as SpeakingPhase,
  setSpeakingPhase: (phase: SpeakingPhase) => {},
  testStatus: "not_started" as TestStatus,
  setTestStatus: (status: TestStatus) => {},
});

export const TestProvider = ({ children }: { children: React.ReactNode }) => {
  const [test, setTest] = useState<Test>(INIT_TEST);
  const [component, setComponent] = useState<ComponentName | null>(null);
  const [part, setPart] = useState<string | null>(null);
  const [groupId, setGroupId] = useState<string | null>(null);
  const [questionId, setQuestionId] = useState<string | null>(null);
  const [speakingPhase, setSpeakingPhase] = useState<SpeakingPhase>("examiner");
  const [testStatus, setTestStatus] = useState<TestStatus>("not_started");

  // Get the represented by questions in this test
  const testComponents = useMemo(() => {
    return createTestComponents(test);
  }, [test]);

  // Initialize
  useEffect(() => {
    if (testComponents.length > 0) {
      setComponent(testComponents[0].name as ComponentName);
      setPart(testComponents[0].parts[0].name);
      setGroupId(testComponents[0].parts[0].groups[0].id);
      setQuestionId(testComponents[0].parts[0].questions[0].id);
      // TODO: Consider only doing this after the first question
      // is answered or when the first question group is presented.
      setTestStatus("in_progress");
    }
  }, [testComponents, setComponent, setPart, setGroupId, setTestStatus]);

  const componentQuestions = useMemo(() => {
    return test.questions.filter(
      (question) => question.component === component,
    );
  }, [test.questions, component]);

  const componentGroups = useMemo(() => {
    return test.groups.filter((group) => group.component === component);
  }, [test.groups, component]);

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
      groupFirstQuestion?.part && part !== groupFirstQuestion.part;
    if (shouldUpdatePart) {
      setPart(groupFirstQuestion.part);
    }

    const questionIds = questions?.map((q) => q.id);
    const shouldUpdateQuestionId =
      groupFirstQuestion?.id &&
      (!questionId ||
        (questionIds?.length && !questionIds.includes(questionId)));
    if (shouldUpdateQuestionId) {
      setQuestionId(groupFirstQuestion.id);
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
    return test.questions.find((q) => q.id === questionId) || null;
  }, [test.questions, questionId]);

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

  // Generate question numbers for all questions in all componentParts
  const questionNumbers = useMemo(() => {
    return componentParts.map((part) => ({
      name: part.name,
      questions: part.questions.map((question) => ({
        ...question,
        questionNumbers: generateQuestionNumbers(question.start, question.end),
      })),
    }));
  }, [componentParts]);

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
    questionNumbers,
    testComponents,
  };

  return (
    <TestContext.Provider value={contextValue}>{children}</TestContext.Provider>
  );
};
