import { render, screen } from "@testing-library/react";
import userEvent, { type UserEvent } from "@testing-library/user-event";

import Sandbox from "./Sandbox";

const getFormElements = () => {
  const elements = {
    emailInput: screen.getByRole("textbox", { name: /email/i }),
    passwordInput: screen.getByLabelText("Password"),
    confirmPasswordInput: screen.getByLabelText(/confirm password/i),
    submitButton: screen.getByRole("button", { name: /submit/i }),
  };
  return elements;
};

describe("form testing sandbox component", () => {
  let user: UserEvent;

  beforeEach(() => {
    user = userEvent.setup();
    render(<Sandbox />);
  });

  // When component first mounts (before any user interaction)
  test("inputs should be initially empty", () => {
    // screen.debug();
    // logRoles(container);

    const { emailInput, passwordInput, confirmPasswordInput } =
      getFormElements();

    expect(emailInput).toHaveValue("");
    expect(passwordInput).toHaveValue("");
    expect(confirmPasswordInput).toHaveValue("");
  });

  // When user fills all form fields correctly
  test("should be able to type in the input - onChange", async () => {
    const { emailInput, passwordInput, confirmPasswordInput } =
      getFormElements();

    await user.type(emailInput, "test@gmail.com");
    expect(emailInput).toHaveValue("test@gmail.com");

    await user.type(passwordInput, "123456");
    expect(passwordInput).toHaveValue("123456");

    await user.type(confirmPasswordInput, "123456");
    expect(confirmPasswordInput).toHaveValue("123456");
  });

  // When user does not fill the email field correctly
  test("should show email error if email is invalid", async () => {
    const { emailInput, submitButton } = getFormElements();

    // When the component first mounts - before any user interaction
    expect(screen.queryByText(/invalid email/i)).not.toBeInTheDocument();

    // After user interaction & email is not valid
    await user.type(emailInput, "test");
    await user.click(submitButton);

    expect(screen.getByText(/invalid email/i)).toBeInTheDocument();
  });

  // When the user does not fill the password field correctly
  test("should show password error if password is less than 5 characters", async () => {
    const { emailInput, passwordInput, submitButton } = getFormElements();

    // When the component first mounts - before any user interaction
    expect(
      screen.queryByText(/password must be at least 5 characters/i)
    ).not.toBeInTheDocument();

    // After user interaction & password < 5
    await user.type(emailInput, "test@gmail.com");
    await user.type(passwordInput, "1234");
    await user.click(submitButton);

    expect(
      screen.getByText(/password must be at least 5 characters/i)
    ).toBeInTheDocument();
  });

  // When passwords do not match
  test("should show error if passwords do not match", async () => {
    const { emailInput, passwordInput, confirmPasswordInput, submitButton } =
      getFormElements();

    // When the component first mounts - before any user interaction
    expect(
      screen.queryByText(/passwords do not match/i)
    ).not.toBeInTheDocument();

    // After user interaction & passwords do not match
    await user.type(emailInput, "test@gmail.com");
    await user.type(passwordInput, "123456");
    await user.type(confirmPasswordInput, "012345");
    await user.click(submitButton);

    expect(screen.getByText(/passwords do not match/i)).toBeInTheDocument();
  });

  // Reset form and error states when inputs are valid
  test("valid inputs show no errors and clear fields", async () => {
    const { emailInput, passwordInput, confirmPasswordInput, submitButton } =
      getFormElements();

    await user.type(emailInput, "test@gmail.com");
    await user.type(passwordInput, "123456");
    await user.type(confirmPasswordInput, "123456");
    await user.click(submitButton);

    expect(screen.queryByText(/invalid email/i)).not.toBeInTheDocument();
    expect(
      screen.queryByText(/password must be at least 5 characters/i)
    ).not.toBeInTheDocument();
    expect(
      screen.queryByText(/passwords do not match/i)
    ).not.toBeInTheDocument();

    expect(emailInput).toHaveValue("");
    expect(passwordInput).toHaveValue("");
    expect(confirmPasswordInput).toHaveValue("");
  });
});
