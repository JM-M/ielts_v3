import { Card, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { TestType } from "@/modules/test/types";
import {
  BookOpenTextIcon,
  HeadphonesIcon,
  MicIcon,
  PenToolIcon,
} from "lucide-react";
import { useStartTestApi } from "../../hooks/use-start-test-api";

interface TestCardProps {
  type: TestType;
  title: string;
  testId: string;
}

export const TestCard = ({ type, title, testId }: TestCardProps) => {
  const { startTestMutation } = useStartTestApi();

  const icons: Partial<Record<TestType, React.ReactNode>> = {
    listening: (
      <HeadphonesIcon
        key="listening"
        className="size-3.5 min-w-3.5"
        strokeWidth={1.2}
      />
    ),
    reading: (
      <BookOpenTextIcon
        key="reading"
        className="size-3.5 min-w-3.5"
        strokeWidth={1.2}
      />
    ),
    writing: (
      <PenToolIcon
        key="writing"
        className="size-3.5 min-w-3.5"
        strokeWidth={1.2}
      />
    ),
    speaking: (
      <MicIcon
        key="speaking"
        className="size-3.5 min-w-3.5"
        strokeWidth={1.2}
      />
    ),
  };

  let icon: React.ReactNode = (
    <span className="flex items-center gap-1">{Object.values(icons)}</span>
  );

  if (type !== "full_test") {
    icon = icons[type];
  }

  return (
    <Card
      className="group relative mx-auto w-full max-w-sm cursor-pointer gap-3 p-3 transition-all duration-200 hover:scale-[1.02]"
      onClick={() => startTestMutation.mutate(testId)}
    >
      <CardHeader className="flex items-start justify-between p-0">
        <CardTitle className="line-clamp-2 text-sm leading-4 font-medium">
          {title}
        </CardTitle>
        {icon}
      </CardHeader>
      <CardFooter className="mt-auto flex items-center justify-between p-0">
        <span className="text-muted-foreground inline-flex text-xs">
          Average: <span className="text-primary font-medium">7.5</span>
        </span>
        {/* <span className="text-muted-foreground inline-flex text-xs">
          Last Attempt: <span className="text-primary font-medium">7.5</span>
        </span> */}
      </CardFooter>
    </Card>
  );
};
