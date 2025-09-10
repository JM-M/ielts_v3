"use client";

import { GetReady } from "../components/get-ready";
import { Hero } from "../components/hero";
import { Pricing } from "../components/pricing";
import { TestTypes } from "../components/test-types";
import { Testimonials } from "../components/testimonials";

export const HomeView = () => {
  return (
    <>
      <Hero />
      <TestTypes />
      <Testimonials />
      <Pricing />
      <GetReady />
    </>
  );
};
