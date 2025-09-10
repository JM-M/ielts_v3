import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ArrowRightIcon } from "lucide-react";
import Image from "next/image";

// TODO: use icons instead of images

export const TestTypes = () => {
  const components = [
    {
      name: "Writing",
      description:
        "A writing test includes all four sections of the IELTS exam.",
      image: "/images/writing.png",
    },
    {
      name: "Speaking",
      description:
        "A speaking test includes all four sections of the IELTS exam.",
      image: "/images/speaking.png",
    },
    {
      name: "Reading",
      description:
        "A reading test includes all four sections of the IELTS exam.",
      image: "/images/reading.png",
    },
    {
      name: "Listening",
      description:
        "A listening test includes all four sections of the IELTS exam.",
      image: "/images/listening.png",
    },
  ];

  return (
    <section id="test-types" className="py-10">
      <div className="container grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <Card
          key="full-test"
          className="mx-auto max-w-sm flex-row p-4 shadow-none sm:col-span-2 sm:mx-0 sm:max-w-[unset] lg:col-span-2"
        >
          <div>
            <Image
              src="/images/full-test.png"
              alt="Full Test"
              width={150}
              height={150}
              className="size-[100px] sm:size-[150px]"
            />
          </div>
          <div className="flex flex-1 flex-col">
            <CardHeader className="p-0">
              <CardTitle>Full Test</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              A full test includes all four sections of the IELTS exam.
            </CardContent>
            <CardFooter className="mt-auto p-0 pt-5">
              <Button variant="outline" size="sm" className="ml-auto flex">
                Practice Now{" "}
                <ArrowRightIcon className="text-muted-foreground" />
              </Button>
            </CardFooter>
          </div>
        </Card>
        {components.map((component) => (
          <Card
            key={component.name}
            className="mx-auto max-w-sm flex-row p-4 shadow-none sm:col-span-1 sm:max-w-[unset] lg:col-span-1"
          >
            <div className="relative max-h-[100px] max-w-[70px] min-w-[50px] sm:size-[150px]">
              <Image
                src={component.image}
                alt={component.name}
                className="h-fit w-[100px] object-contain sm:w-[150px]"
                fill
              />
            </div>
            <div className="flex flex-col">
              <CardHeader className="p-0">
                <CardTitle>{component.name}</CardTitle>
              </CardHeader>
              <CardContent className="p-0">{component.description}</CardContent>
              <CardFooter className="mt-5 p-0 pt-5">
                <Button variant="outline" size="sm" className="ml-auto flex">
                  Practice Now{" "}
                  <ArrowRightIcon className="text-muted-foreground" />
                </Button>
              </CardFooter>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
};
