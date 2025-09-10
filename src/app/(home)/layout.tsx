import { Footer } from "@/components/layout/footer";
import { MainNavbar } from "@/components/layout/main-navbar";
import { PropsWithChildren } from "react";

const HomeLayout = ({ children }: PropsWithChildren) => {
  return (
    <div>
      <MainNavbar />
      {children}
      <Footer />
    </div>
  );
};
export default HomeLayout;
