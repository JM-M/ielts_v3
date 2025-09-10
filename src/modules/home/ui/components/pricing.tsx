import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckIcon, StarIcon } from "lucide-react";
import { useState } from "react";

// Types
type BillingCycle = "weekly" | "monthly" | "quarterly";

interface PricingPlan {
  price: number;
  period: string;
  originalPrice?: number;
  discount?: number;
  billedAs?: string;
}

interface PricingPlans {
  free: PricingPlan;
  premium: PricingPlan;
}

interface BillingOption {
  key: BillingCycle;
  label: string;
  price: string;
  savings?: string;
}

// Constants
const PRICING_PLANS: Record<BillingCycle, PricingPlans> = {
  weekly: {
    free: { price: 0, period: "forever" },
    premium: { price: 4, period: "week", originalPrice: 4, discount: 0 },
  },
  monthly: {
    free: { price: 0, period: "forever" },
    premium: { price: 15, period: "month", originalPrice: 15, discount: 0 },
  },
  quarterly: {
    free: { price: 0, period: "forever" },
    premium: {
      price: 36,
      period: "one-time",
      originalPrice: 45,
      discount: 20,
      billedAs: "one-time payment",
    },
  },
};

const FEATURES = {
  free: [
    "Access to 2 practice tests per week",
    "Basic performance tracking",
    "Community support",
    "Mobile app access",
    "Basic writing feedback",
  ],
  premium: [
    "Unlimited practice tests",
    "Advanced AI-powered feedback",
    "Detailed performance analytics",
    "Priority customer support",
    "All test types (Academic & General)",
    "Speaking practice with AI",
    "Writing task 1 & 2 practice",
    "Listening & reading exercises",
    "Progress tracking dashboard",
    "Export practice reports",
  ],
} as const;

const BILLING_OPTIONS: BillingOption[] = [
  { key: "weekly", label: "Weekly", price: "$4/week" },
  { key: "monthly", label: "Monthly", price: "$15/month" },
  {
    key: "quarterly",
    label: "3 Months",
    price: "$36 one-time",
    savings: "Save 20%",
  },
];

// Sub-components
const BillingToggle = ({
  billingCycle,
  onBillingCycleChange,
}: {
  billingCycle: BillingCycle;
  onBillingCycleChange: (cycle: BillingCycle) => void;
}) => (
  <div className="flex justify-center">
    <div className="relative rounded-xl border border-gray-200 bg-white p-1.5 shadow-sm">
      {BILLING_OPTIONS.map((option) => (
        <button
          key={option.key}
          onClick={() => onBillingCycleChange(option.key)}
          className={`relative rounded-lg px-6 py-3 text-sm font-medium transition-all duration-200 ${
            billingCycle === option.key
              ? "bg-primary text-primary-foreground shadow-sm"
              : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
          }`}
          aria-pressed={billingCycle === option.key}
          aria-label={`Select ${option.label} billing`}
        >
          {option.savings && (
            <Badge
              variant={billingCycle === option.key ? "secondary" : "outline"}
              className="bg-primary text-primary-foreground absolute -top-2 -right-2 text-xs font-medium"
            >
              {option.savings}
            </Badge>
          )}
          <div className="flex flex-col items-center">
            <div className="font-semibold">{option.label}</div>
          </div>
        </button>
      ))}
    </div>
  </div>
);

const FeatureList = ({ features }: { features: readonly string[] }) => (
  <div className="space-y-3">
    {features.map((feature, index) => (
      <div key={index} className="flex items-start gap-3">
        <CheckIcon className="mt-0.5 h-4 w-4 flex-shrink-0 text-green-500" />
        <span className="text-gray-700">{feature}</span>
      </div>
    ))}
  </div>
);

const PricingCard = ({
  plan,
  pricing,
  features,
  isPopular = false,
  buttonText,
  buttonVariant = "default",
}: {
  plan: "free" | "premium";
  pricing: PricingPlan;
  features: readonly string[];
  isPopular?: boolean;
  buttonText: string;
  buttonVariant?: "default" | "outline";
}) => (
  <Card
    className={`relative shadow-none ${isPopular ? "border-primary/20" : ""}`}
  >
    {isPopular && (
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 transform">
        <Badge className="bg-primary text-primary-foreground px-4 py-1">
          <StarIcon className="mr-1 h-3 w-3" />
          Most Popular
        </Badge>
      </div>
    )}

    <CardHeader className={`pb-8 text-center ${isPopular ? "pt-6" : ""}`}>
      <CardTitle className="text-2xl font-semibold text-gray-900 capitalize">
        {plan}
      </CardTitle>
      <div className="mt-4">
        <span className="text-4xl font-bold text-gray-900">
          ${pricing.price}
        </span>
        <span className="ml-2 text-gray-600">/{pricing.period}</span>
        {pricing.originalPrice && pricing.originalPrice !== pricing.price && (
          <div className="mt-1">
            <span className="text-lg text-gray-500 line-through">
              ${pricing.originalPrice}
            </span>
            <Badge variant="secondary" className="ml-2">
              {pricing.discount}% off
            </Badge>
          </div>
        )}
        {pricing.billedAs && (
          <p className="mt-1 text-sm text-gray-500">{pricing.billedAs}</p>
        )}
      </div>
      <p className="mt-2 text-gray-600">
        {plan === "free"
          ? "Perfect for getting started with IELTS practice"
          : "Everything you need to ace your IELTS exam"}
      </p>
    </CardHeader>

    <CardContent className="space-y-6">
      <Button className="h-12 w-full" variant={buttonVariant}>
        {buttonText}
      </Button>
      <FeatureList features={features} />
    </CardContent>
  </Card>
);

export const Pricing = () => {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>("monthly");
  const currentPricing = PRICING_PLANS[billingCycle];

  return (
    <section id="pricing" className="bg-gray-50 py-20">
      <div className="container">
        {/* Header */}
        <div className="mb-16 text-center">
          <h2 className="mb-4 font-serif text-4xl font-semibold text-gray-900">
            Choose Your Plan
          </h2>
          <p className="mb-8 text-xl text-gray-600">
            Start free and upgrade when you're ready to accelerate your IELTS
            preparation
          </p>
          <BillingToggle
            billingCycle={billingCycle}
            onBillingCycleChange={setBillingCycle}
          />
        </div>

        {/* Pricing Cards */}
        <div className="mx-auto grid max-w-4xl grid-cols-1 gap-8 md:grid-cols-2">
          <PricingCard
            plan="free"
            pricing={currentPricing.free}
            features={FEATURES.free}
            buttonText="Get Started Free"
            buttonVariant="outline"
          />
          <PricingCard
            plan="premium"
            pricing={currentPricing.premium}
            features={FEATURES.premium}
            isPopular
            buttonText="Start Premium Trial"
          />
        </div>

        {/* Additional Info */}
        <div className="mt-12 text-center">
          <p className="mb-4 text-gray-600">
            All plans include a 7-day free trial. Cancel anytime.
          </p>
          <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-500">
            <span className="flex items-center gap-1">
              <CheckIcon className="h-4 w-4 text-green-500" />
              No setup fees
            </span>
            <span className="flex items-center gap-1">
              <CheckIcon className="h-4 w-4 text-green-500" />
              Cancel anytime
            </span>
            <span className="flex items-center gap-1">
              <CheckIcon className="h-4 w-4 text-green-500" />
              7-day free trial
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
