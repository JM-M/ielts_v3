import { MainNavbar } from "@/components/layout/main-navbar";
import { MainSidebar } from "@/components/layout/main-sidebar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import React from "react";

type Props = {
	children: React.ReactNode;
};

const layout = ({ children }: Props) => {
	return (
		<SidebarProvider>
			<MainSidebar />
			<SidebarInset>
				<MainNavbar />
				<div className="p-4 pt-[68px] h-full">{children}</div>
			</SidebarInset>
		</SidebarProvider>
	);
};

export default layout;
