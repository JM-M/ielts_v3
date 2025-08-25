import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export const CTA = () => {
  return (
    <div className="space-y-2">
      <div className="mx-auto flex w-fit items-center justify-center rounded-full border border-blue-600 bg-white p-1">
        <Input
          placeholder="Enter your email"
          className="border-none text-blue-600 shadow-none placeholder:text-blue-600/70"
          disableFocusRing
          autoGrow
        />
        <Button
          size="lg"
          className="rounded-full bg-blue-600 px-4 py-4 text-lg font-medium text-white shadow-lg transition-all duration-200 hover:bg-blue-700 hover:shadow-xl"
        >
          Get notified
        </Button>
      </div>

      <p className="text-sm text-gray-500">Join 1750+ test takers</p>
    </div>
  );
};
