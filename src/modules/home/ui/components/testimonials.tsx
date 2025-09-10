import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { useEffect, useState } from "react";

const testimonials = [
  {
    id: 1,
    quote:
      "The practice tests were incredibly realistic and the detailed feedback helped me identify my weak areas. I improved my band score from 6.5 to 8.0 in just 6 weeks of focused preparation.",
    author: "Maria S.",
    location: "Barcelona, Spain",
    type: "Academic",
  },
  {
    id: 2,
    quote:
      "The speaking practice sessions with AI feedback were game-changing. I went from being nervous about the speaking test to scoring 8.5. The personalized tips really made a difference.",
    author: "Ahmed K.",
    location: "Cairo, Egypt",
    type: "General Training",
  },
  {
    id: 3,
    quote:
      "I loved how the app tracked my progress across all four skills. The writing feedback was especially helpful - I finally understood how to structure my essays properly and improved from 6.0 to 7.5.",
    author: "Yuki T.",
    location: "Tokyo, Japan",
    type: "Academic",
  },
  {
    id: 4,
    quote:
      "The listening exercises were so close to the real test format. I practiced daily for 3 months and achieved my target score of 7.0. The app made studying enjoyable and effective.",
    author: "Priya M.",
    location: "Mumbai, India",
    type: "General Training",
  },
];

export const Testimonials = () => {
  const [api, setApi] = useState<any>();
  const [current, setCurrent] = useState(0);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!api) {
      return;
    }

    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap() + 1);

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1);
    });
  }, [api]);

  return (
    <section id="testimonials" className="bg-white py-20">
      <div className="container">
        <div className="mb-12 text-center">
          <h2 className="mb-4 font-serif text-3xl font-semibold text-gray-900">
            Hear From Our Customers
          </h2>
          <p className="text-lg text-gray-600">
            Real success stories from IELTS test takers worldwide
          </p>
        </div>

        <Carousel
          setApi={setApi}
          opts={{
            align: "start",
            loop: true,
          }}
          className="mx-auto w-full max-w-4xl"
        >
          <CarouselContent>
            {testimonials.map((testimonial) => (
              <CarouselItem key={testimonial.id}>
                <Card className="border-0 bg-white px-12 py-0 shadow-none">
                  <blockquote className="mb-8 font-serif text-2xl leading-relaxed text-gray-700 md:text-3xl">
                    "{testimonial.quote}"
                  </blockquote>
                  <div className="text-right">
                    <div className="font-serif text-lg font-medium text-gray-700">
                      {testimonial.author} | {testimonial.location}
                    </div>
                    <div className="mt-1 font-serif text-sm text-gray-500">
                      {testimonial.type}
                    </div>
                  </div>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious variant="ghost" />
          <CarouselNext variant="ghost" />
        </Carousel>

        {/* Carousel Indicators */}
        <div className="mt-8 flex justify-center space-x-2">
          {Array.from({ length: count }).map((_, index) => (
            <Button
              key={index}
              variant={current === index + 1 ? "default" : "outline"}
              size="sm"
              className="size-2 rounded-full p-0"
              onClick={() => api?.scrollTo(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
