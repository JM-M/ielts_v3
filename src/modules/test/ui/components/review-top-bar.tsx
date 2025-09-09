import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  BookOpenIcon,
  HeadphonesIcon,
  MicIcon,
  PenToolIcon,
} from "lucide-react";
import { useResultApi } from "../../hooks/use-result-api";
import { useTest } from "../../hooks/use-test";
import { ComponentName } from "../../types";

const componentConfig = {
  listening: {
    icon: HeadphonesIcon,
    label: "Listening",
    bandKey: "listeningBand" as const,
  },
  reading: {
    icon: BookOpenIcon,
    label: "Reading",
    bandKey: "readingBand" as const,
  },
  writing: {
    icon: PenToolIcon,
    label: "Writing",
    bandKey: "writingBand" as const,
  },
  speaking: {
    icon: MicIcon,
    label: "Speaking",
    bandKey: "speakingBand" as const,
  },
} as const;

export const ReviewTopBar = () => {
  const { testComponents, component, switchToComponent } = useTest();

  const { resultQuery } = useResultApi();
  const { overallBand, ...componentBands } = resultQuery.data || {};

  const getComponentBandScore = (componentName: string) => {
    const config =
      componentConfig[componentName as keyof typeof componentConfig];
    if (!config) return null;

    const bandScore =
      componentBands[config.bandKey as keyof typeof componentBands];
    return bandScore || null;
  };

  const handleTabChange = (value: string) => {
    const newComponent = value as
      | "listening"
      | "reading"
      | "writing"
      | "speaking";
    switchToComponent(newComponent);
  };

  return (
    <div className="border-b px-4 py-2">
      <Tabs
        value={component as ComponentName}
        onValueChange={handleTabChange}
        className="scrollbar-hide overflow-x-auto"
      >
        <div className="flex items-center gap-2">
          {/* TODO: Make this button a dialog trigger. The dialog should show how to the overall score is calculated. */}
          <Button className="bg-foreground/80 px-1.5">
            Overall{" "}
            <Badge variant="secondary" className="rounded-sm">
              {overallBand}
            </Badge>
          </Button>
          <TabsList className="h-10 w-fit">
            {testComponents.map((testComponent) => {
              const config =
                componentConfig[
                  testComponent.name as keyof typeof componentConfig
                ];
              if (!config) return null;

              const IconComponent = config.icon;
              const componentBandScore = getComponentBandScore(
                testComponent.name,
              );

              return (
                <TabsTrigger
                  key={testComponent.name}
                  value={testComponent.name}
                  className="px-1.5"
                >
                  <IconComponent className="size-4" />
                  <span className="hidden min-[500px]:inline">
                    {config.label}
                  </span>
                  <Badge variant="secondary" className="rounded-sm">
                    {componentBandScore || "—"}
                  </Badge>
                </TabsTrigger>
              );
            })}
          </TabsList>
        </div>
      </Tabs>
    </div>
  );
};
