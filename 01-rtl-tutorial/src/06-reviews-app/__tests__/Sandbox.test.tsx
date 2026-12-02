import { screen, render } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import Sandbox from "../Sandbox";
import { getFormElements } from "./Form.test";

describe("Review Sandbox Component", () => {
  test("renders review app title", () => {
    render(<Sandbox />);
    const heading = screen.getByRole("heading", { name: /reviews app/i });
    expect(heading).toBeInTheDocument();
  });

  test("add a new review when form is submitted", async () => {
    const user = userEvent.setup();
    render(<Sandbox />);

    // Fill out the form
    const { emailInput, ratingSelect, textArea, submitButton } =
      getFormElements();
    await user.type(emailInput, "john@gmail.com");
    await user.selectOptions(ratingSelect, "5");
    await user.type(textArea, "Great product!");
    await user.click(submitButton);

    expect(screen.getByText("john@gmail.com")).toBeInTheDocument();
    expect(screen.getByText("Great product!")).toBeInTheDocument();
    expect(screen.getByText("⭐".repeat(5))).toBeInTheDocument();
  });

  test("alternative - add a new review when form is submitted", async () => {
    const user = userEvent.setup();
    render(<Sandbox />);

    const reviews = screen.queryAllByRole("article");
    expect(reviews).toHaveLength(0);

    const { emailInput, ratingSelect, textArea, submitButton } =
      getFormElements();

    await user.type(emailInput, "john@gmail.com");
    await user.selectOptions(ratingSelect, "5");
    await user.type(textArea, "Great product!");
    await user.click(submitButton);

    expect(screen.getAllByRole("article")).toHaveLength(1);
  });
});
