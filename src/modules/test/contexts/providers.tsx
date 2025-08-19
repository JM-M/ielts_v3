import { Mode } from "../types";
import { AnswerProvider } from "./answers";
import { TestProvider } from "./test";

interface ProvidersProps {
  children: React.ReactNode;
  mode: Mode;
}

export const Providers = ({ children, mode }: ProvidersProps) => {
  return (
    <TestProvider mode={mode}>
      <AnswerProvider>{children}</AnswerProvider>
    </TestProvider>
  );
};
