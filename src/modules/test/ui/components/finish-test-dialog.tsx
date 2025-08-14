import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useRouter } from "next/navigation";
import { useTest } from "../../hooks/use-test";

export const FinishTestDialog = () => {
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
          <Button onClick={() => router.push("/tests/1/review")}>
            Review Answers
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
