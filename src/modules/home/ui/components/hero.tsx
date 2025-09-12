import { Button } from "@/components/ui/button";
import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";
import { UserAvatars } from "./user-avatars";

export const Hero = () => {
  return (
    <header id="hero">
      <div className="container text-center">
        <div className="mx-auto max-w-3xl">
          <h1 className="relative py-20 pb-10 font-serif text-3xl font-semibold md:text-5xl">
            Maximize your IELTS score with Realistic Tests and Feedback.
          </h1>
          <Button className="h-12 !px-6" asChild>
            <Link href="/tests">
              Start Practice Now <ArrowRightIcon />
            </Link>
          </Button>
          <UserAvatars />
        </div>
      </div>
    </header>
  );
};
