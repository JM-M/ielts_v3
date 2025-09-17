import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";
import { PauseIcon, PlayIcon, RedoIcon, UndoIcon } from "lucide-react";
import { useEffect, useState } from "react";

interface AudioControlsProps {
  isPlaying: boolean;
  playAudio: () => void;
  pauseAudio: () => void;
  progress: number;
  onJumpForward: () => void;
  onJumpBackward: () => void;
  onProgressChange: (progress: number) => void;
  currentTime: number;
  duration: number;
  classNames?: {
    container?: string;
  };
}

export const AudioControls = ({
  isPlaying,
  playAudio,
  pauseAudio,
  progress,
  onProgressChange,
  onJumpForward,
  onJumpBackward,
  currentTime,
  duration,
  classNames,
}: AudioControlsProps) => {
  const [localProgress, setLocalProgress] = useState(progress);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    if (!isDragging) {
      setLocalProgress(progress);
    }
  }, [progress, isDragging]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div
      className={cn(
        "bg-background w-full max-w-sm space-y-2 rounded-xl border p-2",
        classNames?.container,
      )}
    >
      <div className="flex items-center justify-center gap-2">
        <Button
          size="icon"
          variant="ghost"
          className="size-8"
          onClick={onJumpBackward}
        >
          <UndoIcon />
        </Button>
        <Button
          size="icon"
          variant="ghost"
          className="size-8"
          onClick={isPlaying ? pauseAudio : playAudio}
        >
          {isPlaying ? (
            <PauseIcon className="fill-primary" />
          ) : (
            <PlayIcon className="fill-primary" />
          )}
        </Button>
        <Button
          size="icon"
          variant="ghost"
          className="size-8"
          onClick={onJumpForward}
        >
          <RedoIcon />
        </Button>
      </div>
      <div className="relative">
        <span className="absolute -top-6 left-0 text-xs">
          {formatTime(currentTime)}
        </span>
        <span className="absolute -top-6 right-0 text-xs">
          {formatTime(duration)}
        </span>
        <Slider
          value={[localProgress]}
          onValueChange={(value) => {
            setLocalProgress(value[0]);
            setIsDragging(true);
          }}
          onPointerUp={() => {
            setTimeout(() => {
              setIsDragging(false);
            }, 1000);
          }}
          onValueCommit={(value) => {
            onProgressChange(value[0]);
          }}
          min={0}
          max={100}
          step={1}
          className="!h-1"
        />
      </div>
    </div>
  );
};
