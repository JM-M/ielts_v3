import { AnswerProvider } from "./answers";
import { TestProvider } from "./test";

interface ProvidersProps {
  children: React.ReactNode;
}

export const Providers = ({ children }: ProvidersProps) => {
  return (
    <TestProvider>
      <AnswerProvider>{children}</AnswerProvider>
    </TestProvider>
  );
};
