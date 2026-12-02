import { render, screen } from "@testing-library/react";

import List from "../components/List";
import { type Item } from "../utils";

vi.mock("../components/ItemCard", () => {
  return {
    default: () => <article>item card</article>,
  };
});

const mockItems: Item[] = [
  {
    id: "1",
    title: "v1 Review Meeting",
    description: "A demo of the flow app with the CTO",
    category: "urgent",
  },
  {
    id: "2",
    title: "v2 Requirement Gathering & Documentation",
    description: "A session for requirement gathering of v2 flow app",
    category: "important",
  },
];

describe("List Component", () => {
  const mockOnDelete = vi.fn();

  test("renders the flow board heading", () => {
    render(<List items={mockItems} onDelete={mockOnDelete} />);
    expect(
      screen.getByRole("heading", { name: /flow board/i, level: 2 })
    ).toBeInTheDocument();
  });

  test("renders correct number of ItemCards", () => {
    render(<List items={mockItems} onDelete={mockOnDelete} />);

    const cards = screen.getAllByRole("article");
    expect(cards).toHaveLength(2);
  });

  test("renders empty grid when item is not provided", () => {
    render(<List items={[]} onDelete={mockOnDelete} />);

    const cards = screen.queryAllByRole("article");
    expect(cards).toHaveLength(0);
  });

  test("Alternative - renders correct number of ItemCards", () => {
    const { getAllByRole } = render(
      <List items={mockItems} onDelete={mockOnDelete} />
    );

    const cards = getAllByRole("article");
    expect(cards).toHaveLength(2);
  });

  test("Alternative - renders empty grid when item is not provided", () => {
    const { queryAllByRole } = render(
      <List items={[]} onDelete={mockOnDelete} />
    );

    const cards = queryAllByRole("article");
    expect(cards).toHaveLength(0);
  });
});
