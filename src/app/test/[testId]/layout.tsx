import { PropsWithChildren } from "react";

type Props = {};
const TestLayout = ({ children }: PropsWithChildren) => {
	return <main className="min-h-screen flex flex-col">{children}</main>;
};
export default TestLayout;
