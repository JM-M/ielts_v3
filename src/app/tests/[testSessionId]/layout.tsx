import { PropsWithChildren } from "react";

const TestLayout = ({ children }: PropsWithChildren) => {
  return <main className="flex min-h-screen flex-col">{children}</main>;
};
export default TestLayout;
