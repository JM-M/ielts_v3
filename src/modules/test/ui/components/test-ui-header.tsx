import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { useTest } from "../../hooks/use-test";

export const TestUIHeader = () => {
  const { activePart, component, activeQuestionGroup } = useTest();
  const { start, end } = activeQuestionGroup || {};

  let questionRange = "";
  if (start !== end) {
    questionRange = `${start} - ${end}`;
  } else {
    questionRange = `${start}`;
  }

  return (
    <Breadcrumb className="mb-3 border-b pb-3">
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink asChild>
            <span className="capitalize">{component}</span>
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink asChild>
            <span>
              {component === "reading" ? "Passage" : "Part"} {activePart?.name}
            </span>
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Questions {questionRange}</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
};
