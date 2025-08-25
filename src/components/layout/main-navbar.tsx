import Link from "next/link";

export const MainNavbar = () => {
  return (
    <nav className="flex items-center justify-between p-4">
      <Link href="/">
        <span className="font-m-plus-rounded-1c text-2xl font-extrabold text-blue-600">
          Simple IELTS
        </span>
      </Link>
    </nav>
  );
};
