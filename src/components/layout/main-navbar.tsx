"use client";

import { Menu } from "lucide-react";
import { NavHeader } from "./nav-header";
import { Button } from "../ui/button";
import { useSidebar } from "../ui/sidebar";
import { cn } from "@/lib/utils";

export const MainNavbar = () => {
	const { state, toggleSidebar, isMobile } = useSidebar();

	const fullWidth = state === "collapsed" || isMobile;

	return (
		<nav
			className={cn(
				"flex items-center justify-between p-4 fixed top-0 right-0 bg-background transition-all duration-300",
				{
					"w-full": fullWidth,
					"w-[calc(100svw-(256px))]": !fullWidth,
				}
			)}
		>
			{isMobile && <NavHeader />}
			<Button variant="ghost" size="icon" onClick={toggleSidebar}>
				<Menu />
			</Button>
		</nav>
	);
};
