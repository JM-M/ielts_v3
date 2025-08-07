import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

export const WritingTextarea = ({
  className,
  ...props
}: React.ComponentProps<typeof Textarea>) => {
  return (
    <div className="mx-1 h-full">
      <Textarea
        className={cn("h-full", className)}
        placeholder="Enter your answer here..."
        {...props}
      />
    </div>
  );
};
