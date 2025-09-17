import { TestEditorProvider } from "./test-editor";

interface ProvidersProps {
  children: React.ReactNode;
}

export const Providers = ({ children }: ProvidersProps) => {
  return <TestEditorProvider>{children}</TestEditorProvider>;
};
