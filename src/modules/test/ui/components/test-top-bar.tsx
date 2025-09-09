import { Button } from "@/components/ui/button";
import { ArrowLeftIcon } from "lucide-react";
import { useState } from "react";
import { useTest } from "../../hooks/use-test";
import { ConfirmFinishDialog } from "./confirm-finish-dialog";
import { Countdown } from "./countdown";

export const TestTopBar = () => {
  const [confirmFinishDialogOpen, setConfirmFinishDialogOpen] = useState(false);

  const { component, isLastComponent } = useTest();

  return (
    <>
      <ConfirmFinishDialog
        open={confirmFinishDialogOpen}
        onOpenChange={setConfirmFinishDialogOpen}
      />
      <nav className="bg-primary text-background sticky top-0 flex h-14 items-center justify-between px-4">
        <Button variant="ghost" size="icon">
          <ArrowLeftIcon className="h-4 w-4" />
        </Button>
        <Countdown />
        <Button
          variant="outline"
          className="bg-primary capitalize"
          onClick={() => setConfirmFinishDialogOpen(true)}
        >
          {isLastComponent ? "Finish Test" : `Finish ${component}`}
        </Button>
      </nav>
    </>
  );
};
