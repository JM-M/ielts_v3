import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const Benefits = () => {
  const benefits = [
    {
      title: "High quality questions",
      description:
        "Access carefully crafted questions that mirror the actual IELTS exam format and difficulty level for authentic practice.",
      icon: "⭐",
    },
    {
      title: "Accurate assessment",
      description:
        "Get precise scoring and evaluation that reflects your true IELTS performance with detailed breakdowns by skill area.",
      icon: "🎯",
    },
    {
      title: "AI powered corrections",
      description:
        "Receive intelligent feedback and corrections powered by advanced AI to help you understand and improve your mistakes.",
      icon: "🤖",
    },
    {
      title: "Progress tracking",
      description:
        "Monitor your improvement over time with detailed analytics and personalized study recommendations based on your performance.",
      icon: "📈",
    },
  ];

  return (
    <section>
      <div className="container">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          {benefits.map((benefit, index) => (
            <Card
              key={index}
              className="gap-2 text-center shadow-md transition-shadow duration-300 hover:shadow-xl"
            >
              <CardHeader>
                <div className="mb-4 text-4xl">{benefit.icon}</div>
                <CardTitle className="text-xl font-medium">
                  {benefit.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  {benefit.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
