"use client";

import Link from "next/link";
import * as React from "react";

import {
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";

const testTypes = [
  {
    title: "Full Test",
    href: "/#test-types",
    description: "Complete IELTS practice test with all four sections.",
  },
  {
    title: "Writing",
    href: "/#test-types",
    description: "Practice writing tasks with detailed feedback.",
  },
  {
    title: "Speaking",
    href: "/#test-types",
    description: "Improve speaking skills with AI-powered practice.",
  },
  {
    title: "Reading",
    href: "/#test-types",
    description: "Master reading comprehension techniques.",
  },
  {
    title: "Listening",
    href: "/#test-types",
    description: "Enhance listening skills with realistic audio.",
  },
];

export function MainNavItems() {
  return (
    <>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
            <Link href="/">Home</Link>
          </NavigationMenuLink>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <NavigationMenuTrigger>Practice Tests</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-[400px] gap-2 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
              {testTypes.map((testType) => (
                <ListItem
                  key={testType.title}
                  title={testType.title}
                  href={testType.href}
                >
                  {testType.description}
                </ListItem>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
            <Link href="/#testimonials">Testimonials</Link>
          </NavigationMenuLink>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
            <Link href="/#pricing">Pricing</Link>
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </>
  );
}

function ListItem({
  title,
  children,
  href,
  ...props
}: React.ComponentPropsWithoutRef<"li"> & { href: string }) {
  return (
    <li {...props}>
      <NavigationMenuLink asChild>
        <Link href={href}>
          <div className="text-sm leading-none font-medium">{title}</div>
          <p className="text-muted-foreground line-clamp-2 text-sm leading-snug">
            {children}
          </p>
        </Link>
      </NavigationMenuLink>
    </li>
  );
}
