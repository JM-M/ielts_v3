import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Criteria } from "./criteria";
import { Overview } from "./overview";

export const WritingFeedback = () => {
  return (
    <div className="@container">
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="mx-auto w-fit md:mx-0">
          <TabsTrigger value="overview" className="w-fit">
            <span>Overview</span>
          </TabsTrigger>
          <TabsTrigger value="task-achievement" className="w-fit">
            <span className="hidden @[736px]:inline">Task Achievement</span>
            <span className="@[736px]:hidden">TA</span>
          </TabsTrigger>
          <TabsTrigger value="coherence-cohesion" className="w-fit">
            <span className="hidden @[736px]:inline">Coherence & Cohesion</span>
            <span className="@[736px]:hidden">CC</span>
          </TabsTrigger>
          <TabsTrigger value="lexical-resource" className="w-fit">
            <span className="hidden @[736px]:inline">Lexical Resource</span>
            <span className="@[736px]:hidden">LR</span>
          </TabsTrigger>
          <TabsTrigger value="grammatical-range" className="w-fit">
            <span className="hidden @[736px]:inline">
              Grammatical Range & Accuracy
            </span>
            <span className="@[736px]:hidden">GRA</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <Overview />
        </TabsContent>

        <TabsContent value="task-achievement">
          <Criteria criteria="Task Achievement" />
        </TabsContent>

        <TabsContent value="coherence-cohesion">
          <Criteria criteria="Coherence & Cohesion" />
        </TabsContent>

        <TabsContent value="lexical-resource">
          <Criteria criteria="Lexical Resource" />
        </TabsContent>

        <TabsContent value="grammatical-range">
          <Criteria criteria="Grammatical Range & Accuracy" />
        </TabsContent>
      </Tabs>
    </div>
  );
};
