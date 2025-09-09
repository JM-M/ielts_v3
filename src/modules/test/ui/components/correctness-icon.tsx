import { cn } from "@/lib/utils";
import { CheckIcon, LucideProps, XIcon } from "lucide-react";

type CorrectnessIconProps = LucideProps & {
  isCorrect: boolean;
};

export const CorrectnessIcon = ({
  isCorrect,
  ...props
}: CorrectnessIconProps) => {
  const Icon = isCorrect ? CheckIcon : XIcon;

  return (
    <Icon
      {...props}
      className={cn(
        {
          "text-green-500": isCorrect,
          "text-red-500": !isCorrect,
        },
        props.className,
      )}
    />
  );
};
