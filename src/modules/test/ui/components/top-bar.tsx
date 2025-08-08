import { Button } from "@/components/ui/button";
import { ArrowLeftIcon } from "lucide-react";
import { useState } from "react";
import { useTest } from "../../hooks/use-test";
import { ConfirmFinishDialog } from "./confirm-finish-dialog";
import { Countdown } from "./countdown";

export const TopBar = () => {
  const [confirmFinishDialogOpen, setConfirmFinishDialogOpen] = useState(false);

  const { component } = useTest();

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
        <Countdown seconds={60 * 5 + 10} />
        <Button
          variant="outline"
          className="bg-primary capitalize"
          onClick={() => setConfirmFinishDialogOpen(true)}
        >
          Finish {component}
        </Button>
      </nav>
    </>
  );
};
