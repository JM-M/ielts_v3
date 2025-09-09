import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useParams, useRouter } from "next/navigation";
import { useTest } from "../../hooks/use-test";

export const FinishTestDialog = () => {
  const { testSessionId } = useParams();
  const router = useRouter();

  const { testStatus } = useTest();

  return (
    <Dialog open={testStatus === "finished"}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="sr-only">Test Finished</DialogTitle>
        </DialogHeader>
        <DialogDescription>
          Your answers have been submitted. Click the button below to review
          your answers.
        </DialogDescription>
        <DialogFooter>
          <Button onClick={() => router.push(`/tests/${testSessionId}/review`)}>
            Review Answers
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
