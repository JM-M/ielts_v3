"use client";

import {
	BookOpen,
	Headphones,
	FileText,
	PenTool,
	Mic,
	Info,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
	Sidebar,
	SidebarContent,
	SidebarFooter,
	SidebarGroup,
	SidebarGroupContent,
	SidebarGroupLabel,
	SidebarHeader,
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
	SidebarTrigger,
} from "@/components/ui/sidebar";
import { NavHeader } from "./nav-header";

export const MainSidebar = () => {
	const pathname = usePathname();

	return (
		<Sidebar>
			<SidebarHeader>
				<NavHeader />
			</SidebarHeader>
			<SidebarContent>
				{/* <SidebarGroup>
					<SidebarGroupLabel>Course</SidebarGroupLabel>
					<SidebarGroupContent>
						<SidebarMenu>
							<SidebarMenuItem>
								<Link href="/course/introduction" className="w-full">
									<SidebarMenuButton
										tooltip="Introduction"
										isActive={pathname === "/course/introduction"}
									>
										<Info className="h-4 w-4" />
										<span>Introduction</span>
									</SidebarMenuButton>
								</Link>
							</SidebarMenuItem>

							<SidebarMenuItem>
								<Link href="/course/listening" className="w-full">
									<SidebarMenuButton
										tooltip="Listening"
										isActive={pathname === "/course/listening"}
									>
										<Headphones className="h-4 w-4" />
										<span>Listening</span>
									</SidebarMenuButton>
								</Link>
							</SidebarMenuItem>

							<SidebarMenuItem>
								<Link href="/course/reading" className="w-full">
									<SidebarMenuButton
										tooltip="Reading"
										isActive={pathname === "/course/reading"}
									>
										<FileText className="h-4 w-4" />
										<span>Reading</span>
									</SidebarMenuButton>
								</Link>
							</SidebarMenuItem>

							<SidebarMenuItem>
								<Link href="/course/speaking" className="w-full">
									<SidebarMenuButton
										tooltip="Speaking"
										isActive={pathname === "/course/speaking"}
									>
										<Mic className="h-4 w-4" />
										<span>Speaking</span>
									</SidebarMenuButton>
								</Link>
							</SidebarMenuItem>

							<SidebarMenuItem>
								<Link href="/course/writing" className="w-full">
									<SidebarMenuButton
										tooltip="Writing"
										isActive={pathname === "/course/writing"}
									>
										<PenTool className="h-4 w-4" />
										<span>Writing</span>
									</SidebarMenuButton>
								</Link>
							</SidebarMenuItem>
						</SidebarMenu>
					</SidebarGroupContent>
				</SidebarGroup> */}

				<SidebarGroup>
					<SidebarGroupLabel>Practice</SidebarGroupLabel>
					<SidebarGroupContent>
						<SidebarMenu>
							<SidebarMenuItem>
								<Link href="/practice/full-tests" className="w-full">
									<SidebarMenuButton
										tooltip="Full Tests"
										isActive={pathname === "/practice/full-tests"}
									>
										<BookOpen className="h-4 w-4" />
										<span>Full Tests</span>
									</SidebarMenuButton>
								</Link>
							</SidebarMenuItem>

							<SidebarMenuItem>
								<Link href="/practice/listening" className="w-full">
									<SidebarMenuButton
										tooltip="Listening"
										isActive={pathname === "/practice/listening"}
									>
										<Headphones className="h-4 w-4" />
										<span>Listening</span>
									</SidebarMenuButton>
								</Link>
							</SidebarMenuItem>

							<SidebarMenuItem>
								<Link href="/practice/reading" className="w-full">
									<SidebarMenuButton
										tooltip="Reading"
										isActive={pathname === "/practice/reading"}
									>
										<FileText className="h-4 w-4" />
										<span>Reading</span>
									</SidebarMenuButton>
								</Link>
							</SidebarMenuItem>

							<SidebarMenuItem>
								<Link href="/practice/speaking" className="w-full">
									<SidebarMenuButton
										tooltip="Speaking"
										isActive={pathname === "/practice/speaking"}
									>
										<Mic className="h-4 w-4" />
										<span>Speaking</span>
									</SidebarMenuButton>
								</Link>
							</SidebarMenuItem>

							<SidebarMenuItem>
								<Link href="/practice/writing" className="w-full">
									<SidebarMenuButton
										tooltip="Writing"
										isActive={pathname === "/practice/writing"}
									>
										<PenTool className="h-4 w-4" />
										<span>Writing</span>
									</SidebarMenuButton>
								</Link>
							</SidebarMenuItem>
						</SidebarMenu>
					</SidebarGroupContent>
				</SidebarGroup>
			</SidebarContent>

			<SidebarFooter>
				<div className="flex items-center gap-2 px-2">
					<SidebarTrigger />
					<span className="text-xs text-muted-foreground">Toggle Sidebar</span>
				</div>
			</SidebarFooter>
		</Sidebar>
	);
};
