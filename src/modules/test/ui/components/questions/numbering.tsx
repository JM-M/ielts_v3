import { cn } from "@/lib/utils";
import { HTMLAttributes } from "react";

export const Numbering = ({
  start,
  end,
  className,
  ...props
}: HTMLAttributes<HTMLSpanElement> & {
  start: number;
  end: number;
}) => {
  const isSingleQuestion = start === end;

  let numbering = "";
  if (isSingleQuestion) {
    numbering = `${start}.`;
  } else {
    numbering = `${start}-${end}.`;
  }

  return (
    <span
      className={cn("text-muted-foreground font-semibold", className)}
      {...props}
    >
      {numbering}
    </span>
  );
};
