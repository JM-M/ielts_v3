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

interface ConfirmFinishDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const ConfirmFinishDialog = ({
  open,
  onOpenChange,
}: ConfirmFinishDialogProps) => {
  const { finishComponent } = useTest();
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Are you sure?</DialogTitle>
          <DialogDescription>
            You still have some time left. You will not be able to return to the
            section once you finish it.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Back to Test
          </Button>
          <Button
            variant="default"
            onClick={() => {
              finishComponent();
              onOpenChange(false);
            }}
          >
            Finish Section
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
