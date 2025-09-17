import { COMPONENT_NAMES } from "@/modules/test/constants";
import { useParams } from "next/navigation";
import { createContext, useContext, useState } from "react";
import { ComponentName } from "../../test/types";
import { getParts } from "../utils";

export const TestEditorContext = createContext({
  component: COMPONENT_NAMES[0] as ComponentName,
  setComponent: (component: ComponentName) => {},
  part: "1" as string,
  setPart: (part: string) => {},
  groupId: null as string | null,
  setGroupId: (groupId: string) => {},
  questionId: null as string | null,
  setQuestionId: (questionId: string) => {},
});

interface TestEditorProviderProps {
  children: React.ReactNode;
}

export const TestEditorProvider = ({ children }: TestEditorProviderProps) => {
  const { testId } = useParams();
  console.log("testId:", testId);

  const [component, setComponent] = useState<ComponentName>(COMPONENT_NAMES[0]);
  const [part, setPart] = useState<string>(getParts(component)[0] || "1");
  const [groupId, setGroupId] = useState<string | null>(null);
  const [questionId, setQuestionId] = useState<string | null>(null);

  const contextValue = {
    component,
    setComponent,
    part,
    setPart,
    groupId,
    setGroupId,
    questionId,
    setQuestionId,
  };

  return (
    <TestEditorContext.Provider value={contextValue}>
      {children}
    </TestEditorContext.Provider>
  );
};

export const useTestEditorContext = () => {
  const context = useContext(TestEditorContext);
  if (context === undefined) {
    throw new Error(
      "useTestEditorContext must be used within a TestEditorProvider",
    );
  }
  return context;
};
