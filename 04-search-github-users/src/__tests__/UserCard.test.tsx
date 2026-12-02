import { render, screen } from "@testing-library/react";

import UserCard from "@/components/user/UserCard";

describe("UserCard Component", () => {
  const mockProps = {
    avatarUrl: "https://example.com/avatar.jpg",
    name: "David Johnson",
    bio: "Frontend Developer",
    url: "https://github.com/davidj",
  };

  test("renders user bio data correctly", () => {
    render(<UserCard {...mockProps} />);
    expect(screen.getByText("David Johnson")).toBeInTheDocument();
    expect(screen.getByText("Frontend Developer")).toBeInTheDocument();

    const avatarImage = screen.getByAltText("David Johnson");
    expect(avatarImage).toBeInTheDocument();
    expect(avatarImage).toHaveAttribute(
      "src",
      "https://example.com/avatar.jpg"
    );

    const followLink = screen.getByRole("link", { name: /follow/i });
    expect(followLink).toHaveAttribute("href", "https://github.com/davidj");
    expect(followLink).toHaveAttribute("target", "_blank");
    expect(followLink).toHaveAttribute("rel", "noreferrer");
  });

  test('renders default values when "name" and "bio" are not provided', () => {
    const propsWithoutNameBio = {
      ...mockProps,
      name: "",
      bio: "",
    };

    render(<UserCard {...propsWithoutNameBio} />);

    expect(screen.getByText("Coding Addict")).toBeInTheDocument();
    expect(
      screen.getByText("Passionate about coding and technology")
    ).toBeInTheDocument();
  });
});
