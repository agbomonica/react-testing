import { screen, render } from "@testing-library/react";
import type { ReactNode } from "react";

import ForkedRepos from "@/components/charts/ForkedRepos";
import { mockRepositories } from "./utils.test";

// Mock Shadcn chart named components
vi.mock("@/components/ui/chart", () => ({
  ChartContainer: ({ children }: { children: ReactNode }) => (
    <div>{children}</div>
  ),
  ChartTooltip: ({ content }: { content: ReactNode }) => <div>{content}</div>,
  ChartTooltipContent: () => <div>Tooltip Content</div>,
}));

// Mock Rechart named components
vi.mock("recharts", () => ({
  Bar: () => <div>Bar</div>,
  BarChart: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  CartesianGrid: () => <div>CartesianGrid</div>,
  XAxis: () => <div>XAxis</div>,
  YAxis: () => <div>YAxis</div>,
}));

describe("ForkedRepos Component", () => {
  beforeEach(() => {
    render(<ForkedRepos repositories={mockRepositories} />);
  });

  test("should render ForkedRepos correctly", () => {
    const heading = screen.getByText("Forked Repos");
    expect(heading).toBeInTheDocument();
  });

  test("should render chart with correct data", () => {
    expect(screen.getByText("Bar")).toBeInTheDocument();
    expect(screen.getByText("CartesianGrid")).toBeInTheDocument();
    expect(screen.getByText("XAxis")).toBeInTheDocument();
    expect(screen.getByText("YAxis")).toBeInTheDocument();
    expect(screen.getByText("Tooltip Content")).toBeInTheDocument();
  });
});
