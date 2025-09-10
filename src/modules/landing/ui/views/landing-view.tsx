import { LandingBenefits } from "../components/landing-benefits";
import { LandingHero } from "../components/landing-hero";
import { LandingLowerCTA } from "../components/landing-lower-cta";

export const LandingView = () => {
  return (
    <div className="container mx-auto">
      <LandingHero />
      <LandingBenefits />
      <LandingLowerCTA />
    </div>
  );
};
