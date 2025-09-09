import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export const SpeakingFeedback = () => {
  return (
    <div className="@container">
      <Tabs defaultValue="overall" className="w-full">
        <TabsList className="mx-auto w-fit md:mx-0">
          <TabsTrigger value="overall" className="w-fit">
            <span className="hidden @[736px]:inline">Overall Score</span>
            <span className="@[736px]:hidden">Overall</span>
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

        <TabsContent value="overall">
          Overall score placeholder text
        </TabsContent>

        <TabsContent value="task-achievement">
          Task achievement placeholder text
        </TabsContent>

        <TabsContent value="coherence-cohesion">
          Coherence and cohesion placeholder text
        </TabsContent>

        <TabsContent value="lexical-resource">
          Lexical resource placeholder text
        </TabsContent>

        <TabsContent value="grammatical-range">
          Grammatical range and accuracy placeholder text
        </TabsContent>
      </Tabs>
    </div>
  );
};
