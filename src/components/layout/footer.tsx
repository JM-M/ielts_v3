import { siteConfig } from "@/app/site.config";

export const Footer = () => {
  return (
    <footer className="px-4 py-8">
      <div className="mx-auto max-w-7xl">
        <p className="text-center text-sm">
          &copy; {new Date().getFullYear()} {siteConfig.name}. All rights
          reserved.
        </p>
      </div>
    </footer>
  );
};
