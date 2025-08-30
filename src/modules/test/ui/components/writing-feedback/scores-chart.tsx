import {
  Bar,
  BarChart,
  CartesianGrid,
  LabelList,
  ReferenceLine,
  XAxis,
  YAxis,
} from "recharts";

import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

export const description = "IELTS Academic Writing criteria score chart";

interface ChartDataItem {
  criteria: string;
  score: number;
}

interface ScoresChartProps {
  data: ChartDataItem[];
  showAverageScore?: boolean;
}

const chartConfig = {
  score: {
    label: "Score",
    color: "var(--chart-2)",
  },
  label: {
    color: "var(--background)",
  },
} satisfies ChartConfig;

export const ScoresChart = ({
  data,
  showAverageScore = false,
}: ScoresChartProps) => {
  // Calculate average score rounded to nearest 0.5
  const averageScore =
    Math.round(
      (data.reduce((sum, item) => sum + item.score, 0) / data.length) * 2,
    ) / 2;

  // Calculate dynamic height based on number of bars
  const barHeight = 40; // Height of each bar
  const barSpacing = 20; // Spacing between bars
  const topMargin = 35; // Top margin for reference line label
  const bottomMargin = 20; // Bottom margin
  const totalHeight =
    data.length * barHeight +
    (data.length - 1) * barSpacing +
    topMargin +
    bottomMargin;

  return (
    <ChartContainer
      config={chartConfig}
      className="w-full"
      style={{ height: `${totalHeight}px` }}
    >
      <BarChart
        accessibilityLayer
        data={data}
        layout="vertical"
        margin={{
          right: 16,
          top: showAverageScore ? 35 : 0,
        }}
      >
        <CartesianGrid horizontal={false} />
        <YAxis
          dataKey="criteria"
          type="category"
          tickLine={false}
          tickMargin={10}
          axisLine={false}
          tickFormatter={(value) => value}
          hide
        />
        <XAxis dataKey="score" type="number" hide />
        <ChartTooltip
          cursor={false}
          content={<ChartTooltipContent indicator="line" />}
        />
        {showAverageScore && (
          <ReferenceLine
            x={averageScore}
            stroke="var(--foreground)"
            strokeDasharray="4 4"
            strokeWidth={1}
            label={{
              value: averageScore,
              position: "top",
              fill: "var(--foreground)",
              className: "text-2xl font-semibold",
              fontSize: 24,
              offset: 0,
              dy: -15,
            }}
          />
        )}
        <Bar
          dataKey="score"
          layout="vertical"
          fill="transparent"
          stroke="var(--foreground)"
          strokeWidth={1}
          radius={4}
          barSize={40}
        >
          <LabelList
            dataKey="criteria"
            position="insideLeft"
            offset={8}
            className="fill-foreground"
            fontSize={12}
          />
          <LabelList
            dataKey="score"
            position="right"
            offset={8}
            className="fill-foreground"
            fontSize={12}
          />
        </Bar>
      </BarChart>
    </ChartContainer>
  );
};
