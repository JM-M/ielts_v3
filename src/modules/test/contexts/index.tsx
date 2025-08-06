import { createContext, useMemo, useState } from "react";
import { INIT_TEST } from "../constants";
import { ComponentName, Test } from "../types";

export const TestContext = createContext({
  test: INIT_TEST,
  setTest: (test: Test) => {},
  component: "listening",
  setComponent: (component: ComponentName) => {},
  part: "1",
  setPart: (part: string) => {},
  groupId: "1",
  setGroupId: (groupId: string) => {},
});

export const TestProvider = ({ children }: { children: React.ReactNode }) => {
  const [test, setTest] = useState<Test>(INIT_TEST);
  const [component, setComponent] = useState<ComponentName>("listening");
  const [part, setPart] = useState<string>("1");
  const [groupId, setGroupId] = useState<string>("1");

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
    }),
    [test, component, part, groupId],
  );

  return (
    <TestContext.Provider value={contextValue}>{children}</TestContext.Provider>
  );
};
