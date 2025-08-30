import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useTest } from "../../../hooks/use-test";
import { ContentRenderer } from "../questions/content-renderer";
import { ModelResponse } from "./model-response";
import { UserResponse } from "./user-response";

export const WritingReview = () => {
  const { activeQuestionGroup } = useTest();

  const question = activeQuestionGroup?.questions[0];

  return (
    <div className="w-full">
      {question?.contentJSONString && (
        <ContentRenderer contentJSONString={question.contentJSONString} />
      )}

      <Tabs defaultValue="your-response" className="mt-4 w-full">
        <TabsList className="mx-auto grid w-fit grid-cols-2 md:mx-0">
          <TabsTrigger value="your-response" className="w-fit">
            Your Response
          </TabsTrigger>
          <TabsTrigger value="model-response" className="w-fit">
            Model Response
          </TabsTrigger>
        </TabsList>

        <TabsContent value="your-response" className="mt-1">
          <UserResponse />
        </TabsContent>

        <TabsContent value="model-response" className="mt-1">
          <ModelResponse />
        </TabsContent>
      </Tabs>
    </div>
  );
};
