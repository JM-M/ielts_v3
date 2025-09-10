import { LandingCTA } from "./landing-cta";

export const LandingHero = () => {
  return (
    <section className="relative px-4 py-20 text-center">
      <div className="mx-auto max-w-4xl">
        {/* Main Title */}
        <h1 className="mb-6 text-4xl leading-tight text-gray-700 md:text-6xl">
          Your Easiest Path to a <br className="hidden sm:inline" />
          <span className="font-m-plus-rounded-1c text-blue-600">
            Higher IELTS Score
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mx-auto mb-10 max-w-3xl text-xl leading-relaxed text-gray-600 md:text-2xl">
          Focused mock tests and instant smart feedback that help you improve
          and boost your confidence.
        </p>

        {/* CTA Section */}
        <LandingCTA />
      </div>
    </section>
  );
};
