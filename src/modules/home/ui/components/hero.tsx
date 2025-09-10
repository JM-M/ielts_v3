import { Button } from "@/components/ui/button";
import { ArrowRightIcon } from "lucide-react";
import { UserAvatars } from "./user-avatars";

export const Hero = () => {
  return (
    <header>
      <div className="container mx-auto max-w-xl text-center">
        <h1 className="relative py-20 pb-10 font-serif text-5xl font-semibold">
          Maximize your IELTS score with Realistic Tests and Feedback.
        </h1>
        <Button className="h-12 !px-6">
          Start Practice Now <ArrowRightIcon />
        </Button>
        <UserAvatars />
      </div>
    </header>
  );
};
