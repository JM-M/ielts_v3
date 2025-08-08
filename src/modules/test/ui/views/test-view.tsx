"use client";

import { Providers } from "../../contexts/providers";
import { BottomBar } from "../components/bottom-bar";
import { TestUI } from "../components/test-ui";
import { TopBar } from "../components/top-bar";

export const TestView = () => {
  return (
    <Providers>
      <div className="relative flex min-h-screen flex-col">
        <TopBar />
        <TestUI />
        <BottomBar />
      </div>
    </Providers>
  );
};
