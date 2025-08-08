import { createContext, ReactNode } from "react";
import { Question } from "../types";

interface QuestionContextType {
  question: Question;
}

export const QuestionContext = createContext<QuestionContextType>({
  question: {} as Question,
});

interface QuestionProviderProps {
  children: ReactNode;
  question: Question;
}

export const QuestionProvider = ({
  children,
  question,
}: QuestionProviderProps) => {
  return (
    <QuestionContext.Provider value={{ question }}>
      {children}
    </QuestionContext.Provider>
  );
};
