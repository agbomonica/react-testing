import { screen, render } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { toast } from "sonner";

import SearchForm from "@/components/form/SearchForm";

const mockSetUserName = vi.fn();

// Registers a mock for the sonner module
vi.mock("sonner", () => ({
  toast: {
    error: vi.fn(),
    success: vi.fn(),
    info: vi.fn(),
  },
}));

describe("SearchForm Component", () => {
  const user = userEvent.setup();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  const getFormElements = () => {
    const input = screen.getByRole("textbox", { name: /search/i });
    const button = screen.getByRole("button", { name: /search/i });
    return { input, button };
  };

  test("renders search form correctly", () => {
    render(<SearchForm userName="john.doe" setUserName={mockSetUserName} />);
    const { input, button } = getFormElements();

    expect(input).toHaveValue("john.doe");
    expect(button).toBeInTheDocument();
  });

  test("displays empty input when username is empty", () => {
    render(<SearchForm userName="" setUserName={mockSetUserName} />);
    const { input } = getFormElements();

    expect(input).toHaveValue("");
  });

  test("updates input value onChange", async () => {
    render(<SearchForm userName="" setUserName={mockSetUserName} />);
    const { input } = getFormElements();

    await user.type(input, "john.doe");

    expect(input).toHaveValue("john.doe");
  });

  test("shows toast when submitting an empty input", async () => {
    render(<SearchForm userName="" setUserName={mockSetUserName} />);
    const { button } = getFormElements();

    await user.click(button);

    // Uses the mocked toast
    expect(toast.error).toHaveBeenCalledWith("Enter a valid username");
    expect(mockSetUserName).not.toHaveBeenCalled();
  });

  test("calls setUserName on valid form submission", async () => {
    render(<SearchForm userName="" setUserName={mockSetUserName} />);
    const { input, button } = getFormElements();

    await user.type(input, "john.doe");
    await user.click(button);

    expect(toast.error).not.toHaveBeenCalled();
    expect(mockSetUserName).toHaveBeenCalledWith("john.doe");
  });
});
