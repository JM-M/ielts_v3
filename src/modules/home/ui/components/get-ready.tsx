import { Button } from "@/components/ui/button";
import { ArrowRightIcon, CheckCircleIcon } from "lucide-react";
import Image from "next/image";

export const GetReady = () => {
  return (
    <section id="get-ready" className="py-16 lg:py-24">
      <div className="container">
        <div className="relative grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          {/* Text Content */}
          <div className="relative z-10 space-y-6 text-center lg:text-left">
            <h2 className="text-foreground font-serif text-3xl leading-tight font-medium lg:text-4xl">
              Get ready for test day by practicing with purpose
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Sharpen your skills, reduce stress, and feel confident on test
              day. Here's how:
            </p>
            <ul className="space-y-4">
              <li className="flex items-start justify-center gap-3 lg:justify-start">
                <CheckCircleIcon
                  className="text-primary mt-0.5 size-5 flex-shrink-0"
                  strokeWidth={1.4}
                />
                <span className="text-foreground text-base">
                  Practice realistic speaking and writing with zero anxiety
                </span>
              </li>
              <li className="flex items-start justify-center gap-3 lg:justify-start">
                <CheckCircleIcon
                  className="text-primary mt-0.5 size-5 flex-shrink-0"
                  strokeWidth={1.4}
                />
                <span className="text-foreground text-base">
                  Get detailed, actionable feedback on your performance
                </span>
              </li>
            </ul>
            <Button className="h-12 !px-6">
              Start Practice Now <ArrowRightIcon />
            </Button>
          </div>

          {/* Visual Content - Hidden on mobile, shown on desktop */}
          <div className="relative hidden lg:block">
            <div className="relative z-10">
              {/* Student Image */}
              <div className="relative mx-auto w-full max-w-md">
                <div className="relative">
                  <Image
                    src="/images/test-taker.png"
                    alt="Student preparing for test"
                    width={400}
                    height={400}
                    className="h-auto w-full object-contain"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Background Image - Absolutely positioned behind text */}
          <div className="absolute inset-0 z-0 flex items-center justify-center lg:hidden">
            <Image
              src="/images/test-taker.png"
              alt="Student preparing for test"
              width={300}
              height={300}
              className="h-auto w-3/4 max-w-xs object-contain opacity-15"
            />
          </div>

          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 -z-10 h-32 w-32 rounded-full bg-yellow-400 opacity-20"></div>
          <div className="absolute bottom-8 left-0 -z-10 h-24 w-24 rounded-full bg-yellow-300 opacity-30"></div>

          {/* Abstract symbols */}
          <div className="absolute top-4 right-8 text-2xl text-gray-600">*</div>
          <div className="absolute top-8 right-4 text-xl text-gray-600">♦</div>
          <div className="absolute top-12 right-12 text-lg text-gray-600">
            ×
          </div>
          <div className="absolute right-4 bottom-16 text-xl text-gray-600">
            □
          </div>

          {/* Paper element */}
          <div className="absolute bottom-4 left-4 h-16 w-20 rotate-12 transform rounded border border-gray-200 bg-yellow-50 shadow-sm">
            <div className="space-y-1 p-2">
              <div className="h-0.5 rounded bg-gray-300"></div>
              <div className="h-0.5 w-3/4 rounded bg-gray-300"></div>
              <div className="h-0.5 w-1/2 rounded bg-gray-300"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
