import { Footer } from "@/components/layout/footer";
import { MainNavbar } from "@/components/layout/main-navbar";
import { PropsWithChildren } from "react";

const HomeLayout = ({ children }: PropsWithChildren) => {
  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-100">
      <MainNavbar />
      {children}
      <Footer />
    </div>
  );
};
export default HomeLayout;
