import { cn } from "@/lib/utils";
import { ClockIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { useTest } from "../../hooks/use-test";

interface CountdownProps {
  onComplete?: () => void;
}

export const Countdown = ({ onComplete }: CountdownProps) => {
  const { component, test } = useTest();

  const [timeLeft, setTimeLeft] = useState(0); // Convert minutes to seconds
  const [isRunning, setIsRunning] = useState(true);

  useEffect(() => {
    if (!test) return;

    const allotedTime =
      test.allotedTimeSeconds[
        component as keyof typeof test.allotedTimeSeconds
      ];
    if (allotedTime) {
      setTimeLeft(allotedTime);
    }
  }, [component, test?.allotedTimeSeconds]);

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

  if (timeLeft === 0) {
    return null;
  }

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
