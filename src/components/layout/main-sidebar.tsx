"use client";

import { siteConfig } from "@/app/site.config";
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
import { useIsMobile } from "@/hooks/use-mobile";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "../ui/button";
// import { DashboardTrial } from "./dashboard-trial";
// import { DashboardUserButton } from "./dashboard-user-button";

const mainSection = [
  {
    label: "Home",
    href: "/",
  },
];

const practiceTestsSection = [
  {
    label: "Full Test",
    href: "/#test-types",
  },
  {
    label: "Writing",
    href: "/#test-types",
  },
  {
    label: "Speaking",
    href: "/#test-types",
  },
  {
    label: "Listening",
    href: "/#test-types",
  },
  {
    label: "Reading",
    href: "/#test-types",
  },
];

const otherSection = [
  {
    label: "Testimonials",
    href: "/#testimonials",
  },
  {
    label: "Pricing",
    href: "/#pricing",
  },
];

export const MainSidebar = () => {
  const pathname = usePathname();
  const isMobile = useIsMobile();

  if (!isMobile) return null;

  return (
    <Sidebar side="right">
      <SidebarHeader className="text-sidebar-accent-foreground">
        <Link href="/" className="flex items-center gap-2 px-2 pt-2">
          <Image src="/logo.png" width={36} height={36} alt="logo" />
          <span className="font-m-plus-rounded-1c text-2xl font-bold">
            <span className="lg:hidden">{siteConfig.acronym}</span>
            <span className="hidden lg:block">{siteConfig.name}</span>
          </span>
        </Link>
      </SidebarHeader>
      <div className="px-2 py-2">
        <Separator />
      </div>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainSection.map((item) => {
                const { href, label } = item;
                const isActive = pathname === href;
                return (
                  <SidebarMenuItem key={href}>
                    <SidebarMenuButton isActive={isActive} asChild>
                      <Link href={href}>
                        <span>{label}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <div className="px-2 py-2">
          <Separator />
        </div>

        <SidebarGroup>
          <SidebarGroupLabel>Practice</SidebarGroupLabel>
          <SidebarGroupContent className="pl-3">
            <SidebarMenu>
              {practiceTestsSection.map((item, i) => {
                const { href, label } = item;
                const isActive = pathname === href;
                return (
                  <SidebarMenuItem key={i}>
                    <SidebarMenuButton isActive={isActive} asChild>
                      <Link href={href}>
                        <span>{label}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <div className="px-2 py-2">
          <Separator />
        </div>

        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {otherSection.map((item) => {
                const { href, label } = item;
                const isActive = pathname === href;
                return (
                  <SidebarMenuItem key={href}>
                    <SidebarMenuButton isActive={isActive} asChild>
                      <Link href={href}>
                        <span>{label}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <Button variant="outline">Login</Button>
      </SidebarFooter>
    </Sidebar>
  );
};
