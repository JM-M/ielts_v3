import { flatMap, groupBy } from "lodash-es";
import { createContext, useMemo, useState } from "react";
import { INIT_TEST } from "../constants";
import {
  ComponentName,
  QuestionGroupWithQuestions,
  Test,
  TestComponent,
  TestPart,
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

  return components.map((componentName) => {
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
  });
};

export const TestContext = createContext({
  test: INIT_TEST,
  setTest: (test: Test) => {},
  component: "listening",
  setComponent: (component: ComponentName) => {},
  part: "1",
  setPart: (part: string) => {},
  groupId: "1",
  setGroupId: (groupId: string) => {},
  componentParts: [] as TestPart[],
  activePart: null as TestPart | null,
  questionGroups: [] as QuestionGroupWithQuestions[],
  activeQuestionGroup: null as QuestionGroupWithQuestions | null,
  nextQuestionGroupId: null as string | null,
  previousQuestionGroupId: null as string | null,
  questionNumbers: [] as any[],
  testComponents: [] as TestComponent[],
});

export const TestProvider = ({ children }: { children: React.ReactNode }) => {
  const [test, setTest] = useState<Test>(INIT_TEST);
  const [component, setComponent] = useState<ComponentName>("listening");
  const [part, setPart] = useState<string>("1");
  const [groupId, setGroupId] = useState<string>("1");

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
    return componentParts.find((p) => p.name === part.toString()) || null;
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

  // Calculate test components structure
  const testComponents = useMemo(() => {
    return createTestComponents(test);
  }, [test]);

  const contextValue = useMemo(
    () => ({
      test,
      setTest,
      component,
      setComponent,
      part,
      setPart,
      groupId,
      setGroupId,
      componentParts,
      activePart,
      questionGroups,
      activeQuestionGroup,
      nextQuestionGroupId,
      previousQuestionGroupId,
      questionNumbers,
      testComponents,
    }),
    [
      test,
      component,
      part,
      groupId,
      componentParts,
      activePart,
      questionGroups,
      activeQuestionGroup,
      nextQuestionGroupId,
      previousQuestionGroupId,
      questionNumbers,
      testComponents,
    ],
  );

  return (
    <TestContext.Provider value={contextValue}>{children}</TestContext.Provider>
  );
};
