import Image from "next/image";
import Link from "next/link";

export const MainNavbar = () => {
  return (
    <nav className="flex items-center justify-between p-4">
      <Link href="/" className="inline-flex items-center gap-2">
        <Image alt="logo" src="/logo.svg" width={28} height={28} />
        <span className="font-m-plus-rounded-1c text-2xl font-extrabold text-blue-600">
          Simple IELTS
        </span>
      </Link>
    </nav>
  );
};
