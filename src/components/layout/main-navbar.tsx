import { siteConfig } from "@/app/site.config";
import Image from "next/image";
import Link from "next/link";

export const MainNavbar = () => {
  return (
    <nav className="container flex items-center justify-between py-4">
      <Link href="/" className="inline-flex items-center gap-1">
        <Image alt="logo" src="/logo.png" width={50} height={50} />
        <span className="font-m-plus-rounded-1c text-lg font-bold">
          <span className="md:hidden">{siteConfig.acronym}</span>
          <span className="hidden md:block">{siteConfig.name}</span>
        </span>
      </Link>
    </nav>
  );
};
