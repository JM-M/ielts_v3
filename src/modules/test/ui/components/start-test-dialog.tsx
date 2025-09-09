import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useTest } from "../../hooks/use-test";

export const StartTestDialog = () => {
  const { testStatus, setTestStatus } = useTest();

  return (
    <Dialog open={testStatus === "not_started"}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Start Test</DialogTitle>
        </DialogHeader>
        <DialogDescription>
          You are about to start the test. Please make sure you are ready to
          start.
        </DialogDescription>
        <DialogFooter>
          <Button onClick={() => setTestStatus("in_progress")}>
            Start Test
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
