import { screen, render } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import Form from "../Form";

export const getFormElements = () => {
  const elements = {
    emailInput: screen.getByRole("textbox", { name: /email/i }),
    ratingSelect: screen.getByRole("combobox", { name: /rating/i }),
    textArea: screen.getByRole("textbox", { name: /your review/i }),
    submitButton: screen.getByRole("button", { name: /submit review/i }),
  };
  return elements;
};

describe("Review Form Component", () => {
  const mockOnSubmit = vi.fn();

  beforeEach(() => {
    mockOnSubmit.mockClear();
  });

  test("renders form elements correctly", () => {
    render(<Form onSubmit={mockOnSubmit} />);

    const { emailInput, ratingSelect, textArea, submitButton } =
      getFormElements();

    expect(emailInput).toHaveValue("");
    expect(ratingSelect).toHaveValue("");
    expect(textArea).toHaveValue("");
    expect(submitButton).toBeInTheDocument();
  });

  test("shows error message when review is too short", async () => {
    const user = userEvent.setup();
    render(<Form onSubmit={mockOnSubmit} />);

    const { emailInput, ratingSelect, textArea, submitButton } =
      getFormElements();

    await user.type(emailInput, "izzy@gmail.com");
    await user.selectOptions(ratingSelect, "5");
    await user.type(textArea, "review");
    await user.click(submitButton);

    expect(
      screen.getByText(/review must be at least 10 characters long/i)
    ).toBeInTheDocument();

    expect(mockOnSubmit).not.toHaveBeenCalled();
  });

  test("submits form with valid data", async () => {
    const user = userEvent.setup();
    render(<Form onSubmit={mockOnSubmit} />);

    const { emailInput, ratingSelect, textArea, submitButton } =
      getFormElements();

    await user.type(emailInput, "izzy@gmail.com");
    await user.selectOptions(ratingSelect, "5");
    await user.type(textArea, "Amazing product review");
    await user.click(submitButton);

    expect(mockOnSubmit).toHaveBeenCalledTimes(1);
    expect(mockOnSubmit).toHaveBeenCalledWith({
      email: "izzy@gmail.com",
      rating: "5",
      text: "Amazing product review",
    });
  });
});
