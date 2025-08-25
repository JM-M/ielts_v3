"use client";

import { Providers } from "../../contexts/providers";
import { BottomBar } from "../components/bottom-bar";
import { FinishTestDialog } from "../components/finish-test-dialog";
import { StartTestDialog } from "../components/start-test-dialog";
import { TestTopBar } from "../components/test-top-bar";
import { TestUI } from "../components/test-ui";

export const TestView = () => {
  return (
    <Providers mode="test">
      <StartTestDialog />
      <FinishTestDialog />
      <div className="relative flex min-h-screen flex-col">
        <TestTopBar />
        <TestUI />
        <BottomBar />
      </div>
    </Providers>
  );
};
