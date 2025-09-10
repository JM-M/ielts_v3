export const LandingBenefits = () => {
  const benefits = [
    {
      title: "Practice your way",
      description:
        "Take full tests, single components, or mix and match. Study at your own pace with flexible practice options.",
      icon: "🎯",
    },
    {
      title: "See Exactly where you stand",
      description:
        "Get detailed insights into your performance with precise tracking of strengths and areas for improvement.",
      icon: "📊",
    },
    {
      title: "Simulate Speaking Interview",
      description:
        "Practice with realistic speaking scenarios and get evaluated on all official IELTS criteria.",
      icon: "🗣️",
    },
    {
      title: "Get Actionable feedback",
      description:
        "Receive specific, targeted feedback on each evaluation criteria to know exactly how to improve.",
      icon: "💡",
    },
  ];

  return (
    <section className="px-4 py-8">
      <div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 xl:grid-cols-4">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-md"
            >
              <div className="mb-4 text-4xl">{benefit.icon}</div>
              <h3 className="mb-3 text-xl font-semibold text-gray-900">
                {benefit.title}
              </h3>
              <p className="leading-relaxed text-gray-600">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
