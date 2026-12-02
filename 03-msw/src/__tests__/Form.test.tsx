import { render, screen } from "@testing-library/react";
import userEvent, { type UserEvent } from "@testing-library/user-event";
import Form from "../components/Form";

export const getFormElements = () => {
  return {
    input: screen.getByRole("textbox", { name: /title/i }),
    submitButton: screen.getByRole("button", { name: /add post/i }),
  };
};

describe("Form Component", () => {
  let user: UserEvent;
  const mockOnSubmit = vi.fn();

  beforeEach(() => {
    user = userEvent.setup();
    mockOnSubmit.mockClear();
    render(<Form onSubmit={mockOnSubmit} />);
  });

  test("renders form elements correctly", () => {
    const { input, submitButton } = getFormElements();
    expect(input).toHaveValue("");
    expect(submitButton).toBeInTheDocument();
  });

  test("updates input value onChange", async () => {
    const { input } = getFormElements();

    await user.type(input, "Newly released course");
    expect(input).toHaveValue("Newly released course");
  });

  test("requires title input before submission", async () => {
    const { submitButton } = getFormElements();
    await user.click(submitButton);

    expect(mockOnSubmit).not.toHaveBeenCalled();
  });

  test("submits form with correct data", async () => {
    const { input, submitButton } = getFormElements();

    await user.type(input, "Newly released course");
    await user.click(submitButton);

    expect(mockOnSubmit).toHaveBeenCalledWith({
      title: "Newly released course",
      likes: 0,
    });
  });

  test("clears input after submission", async () => {
    const { input, submitButton } = getFormElements();
    await user.type(input, "Newly released course");
    await user.click(submitButton);

    expect(input).toHaveValue("");
  });
});
