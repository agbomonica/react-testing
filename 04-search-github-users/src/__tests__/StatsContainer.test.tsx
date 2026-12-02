import { render, screen } from "@testing-library/react";

import StatsContainer from "@/components/user/StatsContainer";

describe("StatsContainer Component", () => {
  test("renders all stats cards with correct values", () => {
    const mockProps = {
      totalRepos: 40,
      followers: 250,
      following: 2,
      gists: 500,
    };

    render(<StatsContainer {...mockProps} />);

    expect(screen.getByText("Total Repositories")).toBeInTheDocument();
    expect(screen.getByText("40")).toBeInTheDocument();
    expect(screen.getByText("Followers")).toBeInTheDocument();
    expect(screen.getByText("250")).toBeInTheDocument();
    expect(screen.getByText("Following")).toBeInTheDocument();
    expect(screen.getByText("2")).toBeInTheDocument();
    expect(screen.getByText("Gists")).toBeInTheDocument();
    expect(screen.getByText("500")).toBeInTheDocument();
  });
});
