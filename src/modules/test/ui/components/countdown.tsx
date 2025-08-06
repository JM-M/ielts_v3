import { cn } from "@/lib/utils";
import { ClockIcon } from "lucide-react";
import { useEffect, useState } from "react";

interface CountdownProps {
  seconds: number;
  onComplete?: () => void;
}

export const Countdown = ({ seconds = 60, onComplete }: CountdownProps) => {
  const [timeLeft, setTimeLeft] = useState(seconds); // Convert minutes to seconds
  const [isRunning, setIsRunning] = useState(true);

  useEffect(() => {
    if (!isRunning || timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prevTime) => {
        if (prevTime <= 1) {
          setIsRunning(false);
          onComplete?.();
          return 0;
        }
        return prevTime - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isRunning, timeLeft, onComplete]);

  // Format time as MM:SS
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <span
      className={cn("flex items-center gap-2 text-sm font-medium", {
        "text-red-400": timeLeft <= 300,
        "text-background": timeLeft > 300,
      })}
    >
      <ClockIcon className="size-4" />
      <span>{formatTime(timeLeft)}</span>
    </span>
  );
};
