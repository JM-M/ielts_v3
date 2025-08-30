import { Answer } from "@/modules/test/types";

export const scoreWriting = async ({
  testSessionId,
  answers,
}: {
  testSessionId: string;
  answers: Answer[];
}) => {
  console.log(answers);
  console.log(testSessionId);

  return {
    writingScore: 0,
    speakingScore: 0,
  };
};
