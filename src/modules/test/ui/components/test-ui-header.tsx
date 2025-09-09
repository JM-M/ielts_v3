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
  const { activePart, component, activeQuestionGroup, groupId } = useTest();
  const { start, end } = activeQuestionGroup || {};

  let questionRange = "";
  if (start !== end) {
    questionRange = `${start} - ${end}`;
  } else {
    questionRange = `${start}`;
  }

  return (
    <Breadcrumb className="border-b p-4">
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
