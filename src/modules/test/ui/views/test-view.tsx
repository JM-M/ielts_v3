"use client";

import { Providers } from "../../contexts/providers";
import { BottomBar } from "../components/bottom-bar";
import { TestTopBar } from "../components/test-top-bar";
import { TestUI } from "../components/test-ui";

export const TestView = () => {
  return (
    <Providers>
      <div className="relative flex min-h-screen flex-col">
        <TestTopBar />
        <TestUI />
        <BottomBar />
      </div>
    </Providers>
  );
};
