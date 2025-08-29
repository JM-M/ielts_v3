"use client";

import { Providers } from "../../contexts/providers";
import { BottomBar } from "../components/bottom-bar";
import { ReviewTopBar } from "../components/review-top-bar";
import { ReviewUI } from "../components/review-ui";
import { StartTestDialog } from "../components/start-test-dialog";

export const ReviewView = () => {
  return (
    <Providers mode="review">
      <StartTestDialog />
      <div className="relative flex min-h-screen flex-col">
        <ReviewTopBar />
        <ReviewUI />
        <BottomBar />
      </div>
    </Providers>
  );
};
