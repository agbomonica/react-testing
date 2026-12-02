import { render, screen } from "@testing-library/react";

import Sandbox from "./Sandbox";

describe("search by text sandbox component", () => {
  it("should render heading correctly", () => {
    render(<Sandbox />);

    const heading = screen.getByText("React Testing Library Examples");

    expect(heading).toBeInTheDocument();
  });

  it("should render paragraph with phone number correctly", () => {
    render(<Sandbox />);

    const paragraph = screen.getByText(/\d{3}-\d{3}-\d{4}/);

    expect(paragraph).toBeInTheDocument();
  });

  it("should not render error message initially", () => {
    render(<Sandbox />);

    const paragraph = screen.queryByText("Error message");

    expect(paragraph).not.toBeInTheDocument();
  });

  it("should render multiple list items correctly", () => {
    render(<Sandbox />);

    const listItems = screen.getAllByText("Item 1");

    expect(listItems).toHaveLength(3);
  });

  it("should render async message after delay", async () => {
    render(<Sandbox />);

    const asyncParagraph = await screen.findByText("Async message");

    expect(asyncParagraph).toBeInTheDocument();
  });
});
