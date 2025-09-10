import { siteConfig } from "@/app/site.config";
import Link from "next/link";

export const MainNavbar = () => {
  return (
    <nav className="container flex items-center justify-between py-4">
      <Link href="/" className="inline-flex items-center gap-2">
        {/* <Image alt="logo" src="/logo.svg" width={28} height={28} /> */}
        <span className="font-m-plus-rounded-1c text-2xl font-extrabold">
          {siteConfig.acronym}
        </span>
      </Link>
    </nav>
  );
};
