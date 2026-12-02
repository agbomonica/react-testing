import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import ItemCard from "../components/ItemCard";
import { type Item } from "../utils";

type MockProps = Item & {
  onDelete: (id: string) => void;
};

describe("ItemCard Component", () => {
  const mockProps: MockProps = {
    id: "1",
    title: "v1 Review Meeting",
    description: "A demo of the flow app with the CTO",
    category: "urgent",
    onDelete: vi.fn(),
  };

  test("renders card with correct content", () => {
    render(<ItemCard {...mockProps} />);

    const title = screen.getByRole("heading", {
      name: /v1 review meeting/i,
    });
    const description = screen.getByText("A demo of the flow app with the CTO");
    const category = screen.getByText("urgent");

    expect(title).toBeInTheDocument();
    expect(description).toBeInTheDocument();
    expect(category).toBeInTheDocument();
  });

  test("calls onDelete when delete button is clicked", async () => {
    const user = userEvent.setup();
    render(<ItemCard {...mockProps} />);

    const deleteButton = screen.getByRole("button", {
      name: "Delete task : 1",
    });
    await user.click(deleteButton);

    expect(mockProps.onDelete).toHaveBeenCalledWith("1");
  });
});
