import { render, screen, logRoles } from "@testing-library/react";

import Sandbox from "./Sandbox";

describe("search by role sandbox component", () => {
  test("renders nav and navigation links", () => {
    const { container } = render(<Sandbox />);
    logRoles(container);

    const navigation = screen.getByRole("navigation");
    const homeLink = screen.getByRole("link", { name: "Home" });
    const aboutLink = screen.getByRole("link", { name: "About" });

    expect(navigation).toBeInTheDocument();
    expect(homeLink).toBeInTheDocument();
    expect(aboutLink).toBeInTheDocument();
  });

  test("renders headings with correct hierarchy", () => {
    render(<Sandbox />);

    const mainHeading = screen.getByRole("heading", {
      name: "Main Heading",
      level: 1,
    });
    const subHeading = screen.getByRole("heading", {
      name: "Sub Heading",
      level: 2,
    });

    expect(mainHeading).toBeInTheDocument();
    expect(subHeading).toBeInTheDocument();
  });

  test("renders image with alt text", () => {
    render(<Sandbox />);

    const image = screen.getByRole("img", {
      name: "Example",
    });

    expect(image).toBeInTheDocument();
  });

  test("renders initial buttons", () => {
    render(<Sandbox />);

    const clickMeButton = screen.getByRole("button", { name: "Click me" });
    const submitButton = screen.getByRole("button", { name: "Submit" });
    const cancelButton = screen.getByRole("button", { name: "Cancel" });

    expect(clickMeButton).toBeInTheDocument();
    expect(submitButton).toBeInTheDocument();
    expect(cancelButton).toBeInTheDocument();
  });

  test("should not render error button initially", () => {
    render(<Sandbox />);

    const errorButton = screen.queryByRole("button", { name: "Error" });

    expect(errorButton).not.toBeInTheDocument();
  });

  test("renders async button after delay", async () => {
    render(<Sandbox />);

    const buttonName = /async button/i;
    const hiddenAsyncButton = screen.queryByRole("button", {
      name: buttonName,
    });
    expect(hiddenAsyncButton).not.toBeInTheDocument();

    const asyncButton = await screen.findByRole("button", { name: buttonName });
    expect(asyncButton).toBeInTheDocument();
  });
});
