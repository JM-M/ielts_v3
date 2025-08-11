import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { PlayIcon, RedoIcon, UndoIcon } from "lucide-react";

export const AudioControls = () => {
  return (
    <div className="bg-background w-full max-w-sm space-y-2 rounded-xl border p-2">
      <div className="flex items-center justify-center gap-2">
        <Button size="icon" variant="ghost" className="size-8">
          <UndoIcon />
        </Button>
        <Button size="icon" variant="ghost" className="size-8">
          <PlayIcon className="fill-primary" />
        </Button>
        <Button size="icon" variant="ghost" className="size-8">
          <RedoIcon />
        </Button>
      </div>
      <Progress value={50} className="!h-1.5" />
    </div>
  );
};
