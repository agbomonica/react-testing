import { render, screen, logRoles, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import Sandbox from "./Sandbox";

describe("user interactions sandbox component", () => {
  test("screen debug", () => {
    const { container } = render(<Sandbox />);

    screen.debug();
    logRoles(container);
  });

  test("should increment and decrement count using fireEvent", () => {
    render(<Sandbox />);

    const increaseButton = screen.getByRole("button", { name: /increase/i });
    const decreaseButton = screen.getByRole("button", { name: /decrease/i });

    // Before any user interaction (when component first mounts)
    expect(screen.getByText(/count: 0/i)).toBeInTheDocument();

    // After user interactions
    fireEvent.click(increaseButton);
    expect(screen.getByText(/count: 1/i)).toBeInTheDocument();

    fireEvent.click(decreaseButton);
    expect(screen.getByText(/count: 0/i)).toBeInTheDocument();
  });

  test("should increment and decrement count using userEvent", async () => {
    const user = userEvent.setup();
    render(<Sandbox />);

    const increaseButton = screen.getByRole("button", { name: /increase/i });
    const decreaseButton = screen.getByRole("button", { name: /decrease/i });

    // When component first mounts - (before user interaction)
    expect(screen.getByText(/count: 0/i)).toBeInTheDocument();

    // After user interactions
    await user.click(increaseButton);
    expect(screen.getByText(/count: 1/i)).toBeInTheDocument();

    await user.click(decreaseButton);
    expect(screen.getByText(/count: 0/i)).toBeInTheDocument();
  });

  test("toggles between like and unlike buttons when clicked", async () => {
    const user = userEvent.setup();
    render(<Sandbox />);

    // Before user interaction
    const unlikeButton = screen.getByRole("button", { name: "unlike button" });
    expect(unlikeButton).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "like button" })
    ).not.toBeInTheDocument();

    // After user interactions
    await user.click(unlikeButton);
    const likeButton = screen.getByRole("button", { name: "like button" });
    expect(likeButton).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "unlike button" })
    ).not.toBeInTheDocument();
  });
});
