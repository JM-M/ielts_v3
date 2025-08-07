import { MicIcon } from "lucide-react";

export const SpeakingRecorder = () => {
  return (
    <div className="flex h-full flex-col items-center justify-center">
      <div className="bg-primary text-primary-foreground flex size-40 items-center justify-center rounded-full">
        <MicIcon className="size-20" strokeWidth={1.5} />
      </div>
    </div>
  );
};
