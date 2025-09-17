import { PropsWithChildren } from "react";

const AdminLayout = ({ children }: PropsWithChildren) => {
  return <main className="flex min-h-screen flex-col">{children}</main>;
};
export default AdminLayout;
