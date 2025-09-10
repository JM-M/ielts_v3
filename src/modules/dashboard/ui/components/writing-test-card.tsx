import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { LineChartIcon, PenToolIcon } from "lucide-react";

export const WritingTestCard = () => {
  return (
    <Card className="group relative mx-auto w-full max-w-sm cursor-pointer gap-3 p-3 transition-all duration-200 hover:scale-[1.02]">
      <CardHeader className="flex items-center justify-between p-0">
        <CardTitle className="line-clamp-2 font-medium">
          Writing task topic
        </CardTitle>
        <PenToolIcon className="size-4" />
      </CardHeader>
      <CardContent className="flex flex-wrap gap-2 space-y-2 p-0">
        <Badge variant="secondary" className="text-primary-muted m-0">
          <LineChartIcon className="size-4" strokeWidth={1.5} />
          Line Graph
        </Badge>
      </CardContent>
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
