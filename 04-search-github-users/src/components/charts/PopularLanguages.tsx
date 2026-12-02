import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "../ui/chart";
import { calculateMostPopularLanguages } from "@/utils";
import type { Repository } from "@/types";

const PopularLanguages = ({ repositories }: { repositories: Repository[] }) => {
  const popularLanguages = calculateMostPopularLanguages(repositories);

  const chartConfig = {
    language: {
      label: "Language",
      color: "#2563eb",
    },
  } satisfies ChartConfig;

  return (
    <div>
      <h2 className="mb-4 text-2xl font-semibold text-center">
        Used Languages
      </h2>

      <ChartContainer config={chartConfig} className="w-full h-100">
        <BarChart accessibilityLayer data={popularLanguages}>
          <CartesianGrid vertical={false} />
          <XAxis dataKey="language" tickLine={false} tickMargin={10} />
          <YAxis dataKey="count" />
          <ChartTooltip content={<ChartTooltipContent />} />
          <Bar dataKey="count" fill="var(--color-language)" radius={4} />
        </BarChart>
      </ChartContainer>
    </div>
  );
};

export default PopularLanguages;
