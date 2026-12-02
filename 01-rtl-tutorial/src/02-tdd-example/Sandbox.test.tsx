import { render, screen } from "@testing-library/react";

import Sandbox from "./Sandbox";

describe("tdd example sandbox component", () => {
  it("should render heading", () => {
    render(<Sandbox />);

    const heading = screen.getByText(/testing/i);

    expect(heading).toBeInTheDocument();
  });
});
