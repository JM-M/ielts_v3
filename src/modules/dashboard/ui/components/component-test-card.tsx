import { Card, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { MicIcon } from "lucide-react";

export const ComponentTestCard = () => {
  return (
    <Card className="group relative mx-auto w-full max-w-sm cursor-pointer gap-3 p-3 transition-all duration-200 hover:scale-[1.02]">
      <CardHeader className="flex items-center justify-between p-0">
        <CardTitle className="line-clamp-2 font-medium">
          Speaking task topic
        </CardTitle>
        <MicIcon className="size-4" strokeWidth={1.5} />
      </CardHeader>
      <CardFooter className="mt-auto flex items-center justify-between p-0">
        <span className="text-muted-foreground inline-flex text-xs">
          Average: <span className="text-primary font-medium">7.5</span>
        </span>
        <span className="text-muted-foreground inline-flex text-xs">
          Last Attempt: <span className="text-primary font-medium">7.5</span>
        </span>
      </CardFooter>
    </Card>
  );
};
