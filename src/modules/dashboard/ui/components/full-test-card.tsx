import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Image from "next/image";

export const FullTestCard = () => {
  const components = ["Listening", "Reading", "Writing", "Speaking"];

  return (
    <Card className="group relative mx-auto max-w-sm cursor-pointer gap-2 p-3 transition-all duration-200 hover:scale-[1.02]">
      <div className="absolute top-0 right-2 h-[50px] w-[35px]">
        <Image
          src="/images/full-test.png"
          alt="Full test"
          className="h-fit object-contain"
          fill
        />
      </div>
      <CardHeader className="p-0">
        <CardTitle className="line-clamp-2 font-medium">1.</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-wrap gap-2 space-y-2 p-0">
        {components.map((component) => (
          <Badge
            key={component}
            variant="outline"
            className="text-primary-muted m-0"
          >
            {component}
          </Badge>
        ))}
      </CardContent>
      <CardFooter className="mt-auto p-0 pt-5">
        <span className="text-muted-foreground ml-auto inline-flex text-sm">
          Avg: <span className="text-primary font-medium">7.5</span>
        </span>
      </CardFooter>
    </Card>
  );
};
