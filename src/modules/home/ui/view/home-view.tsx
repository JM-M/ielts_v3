import { Benefits } from "../components/benefits";
import { Hero } from "../components/hero";
import { LowerCTA } from "../components/lower-cta";

export const HomeView = () => {
  return (
    <div className="container mx-auto">
      <Hero />
      <Benefits />
      <LowerCTA />
    </div>
  );
};
