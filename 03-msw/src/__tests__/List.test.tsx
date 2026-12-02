import { render, screen } from "@testing-library/react";

import List from "../components/List";
import { type Post } from "../hooks/usePosts";

const mockPosts: Post[] = [
  {
    id: "1",
    title: "Newly released course",
    likes: 0,
  },
  {
    id: "2",
    title: "Big announcement coming soon!",
    likes: 5,
  },
];

const mockOnLike = vi.fn();
const mockOnDelete = vi.fn();

describe("List Component", () => {
  test("renders correct number of articles", () => {
    render(
      <List posts={mockPosts} onLike={mockOnLike} onDelete={mockOnDelete} />
    );
    const articles = screen.getAllByRole("article");
    expect(articles).toHaveLength(2);
  });

  test("renders empty list when no post is provided", () => {
    render(<List posts={[]} onLike={mockOnLike} onDelete={mockOnDelete} />);
    const articles = screen.queryAllByRole("article");
    expect(articles).toHaveLength(0);
  });
});
