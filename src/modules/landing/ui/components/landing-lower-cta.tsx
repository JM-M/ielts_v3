import { LandingCTA } from "./landing-cta";

export const LandingLowerCTA = () => {
  return (
    <section className="px-4 py-8">
      <div className="space-y-4 text-center">
        <h2 className="mx-auto text-3xl font-medium">
          Ready to boost your IELTS score?
        </h2>
        <p className="mx-auto mb-10 max-w-3xl text-xl leading-relaxed text-gray-600 md:text-2xl">
          Join thousands of students who have already improved their scores with
          our platform.
        </p>
        <LandingCTA />
      </div>
    </section>
  );
};
