"use client";

import { siteConfig } from "@/app/site.config";
import { useIsMobile } from "@/hooks/use-mobile";
import { authClient } from "@/lib/auth-client";
import { MenuIcon, UserIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "../ui/button";
import { NavigationMenu } from "../ui/navigation-menu";
import { useSidebar } from "../ui/sidebar";
import { MainNavItems } from "./main-nav-items";

export const MainNavbar = () => {
  const { data } = authClient.useSession();
  const user = data?.user;

  const isMobile = useIsMobile();
  const { toggleSidebar } = useSidebar();

  return (
    <NavigationMenu className="container flex items-center justify-between py-4 max-[639px]:max-w-screen">
      <Link href="/" className="inline-flex items-center gap-1">
        <Image alt="logo" src="/logo.png" width={50} height={50} />
        <span className="font-m-plus-rounded-1c text-lg font-bold">
          <span className="lg:hidden">{siteConfig.acronym}</span>
          <span className="hidden lg:block">{siteConfig.name}</span>
        </span>
      </Link>
      {!isMobile && <MainNavItems />}
      <div className="flex items-center gap-2">
        {user ? (
          <Button size="icon" variant="ghost">
            <UserIcon />
          </Button>
        ) : (
          <Button variant="outline" asChild>
            <Link href="/sign-in">Login</Link>
          </Button>
        )}
        {isMobile && (
          <Button variant="ghost" size="icon" onClick={toggleSidebar}>
            <MenuIcon className="size-5" />
          </Button>
        )}
      </div>
    </NavigationMenu>
  );
};
