import { Footer } from "@/components/layout/footer";
import { MainNavbar } from "@/components/layout/main-navbar";
import { MainSidebar } from "@/components/layout/main-sidebar";
import { SidebarProvider } from "@/components/ui/sidebar";
import { PropsWithChildren } from "react";

const HomeLayout = ({ children }: PropsWithChildren) => {
  return (
    <SidebarProvider>
      <MainSidebar />
      <main className="flex min-h-screen w-screen flex-col">
        <MainNavbar />
        {children}
        <Footer />
      </main>
    </SidebarProvider>
  );
};
export default HomeLayout;
