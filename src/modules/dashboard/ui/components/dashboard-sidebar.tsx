"use client";

import { Separator } from "@/components/ui/separator";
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
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTestsFilter } from "../../hooks/use-tests-filter";

const practiceTestsSection = [
  {
    label: "Full Test",
    key: "full_test",
  },
  {
    label: "Writing",
    key: "writing",
  },
  {
    label: "Speaking",
    key: "speaking",
  },
  {
    label: "Listening",
    key: "listening",
  },
  {
    label: "Reading",
    key: "reading",
  },
];

export const DashboardSidebar = () => {
  const [testTypeFilter, setTestTypeFilter] = useTestsFilter();
  const pathname = usePathname();

  return (
    <Sidebar>
      <SidebarHeader className="text-sidebar-accent-foreground">
        <Link href="/" className="flex items-center gap-2 px-2 pt-2">
          <Image src="/logo.png" width={36} height={36} alt="logo" />
        </Link>
      </SidebarHeader>
      <div className="px-2 py-2">
        <Separator />
      </div>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>PRACTICE</SidebarGroupLabel>
          <SidebarGroupContent className="pl-3">
            <SidebarMenu>
              {practiceTestsSection.map((item, i) => {
                const { label, key } = item;
                const isActive =
                  pathname === "/tests" && testTypeFilter.type === key;
                return (
                  <SidebarMenuItem
                    key={i}
                    onClick={() =>
                      setTestTypeFilter({
                        type: key as typeof testTypeFilter.type,
                      })
                    }
                  >
                    <SidebarMenuButton
                      isActive={isActive}
                      className={cn("relative cursor-pointer", {
                        "!bg-primary/10 after:bg-primary/50 after:absolute after:top-[5px] after:right-1.5 after:h-[calc(100%-10px)] after:w-1 after:rounded-md after:content-['']":
                          isActive,
                      })}
                      asChild
                    >
                      <span>{label}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <div className="px-2 py-2">
        <Separator />
      </div>
      <SidebarFooter>{/* Empty footer as requested */}</SidebarFooter>
    </Sidebar>
  );
};
