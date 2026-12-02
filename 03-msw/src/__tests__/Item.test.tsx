import { render, screen } from "@testing-library/react";
import userEvent, { type UserEvent } from "@testing-library/user-event";

import Item from "../components/Item";
import { type Post } from "../hooks/usePosts";

const mockPost: Post = {
  id: "1",
  title: "Newly released course",
  likes: 5,
};

const mockOnLike = vi.fn();
const mockOnDelete = vi.fn();

describe("Item Component", () => {
  let user: UserEvent;

  beforeEach(() => {
    user = userEvent.setup();
    vi.clearAllMocks();
    render(
      <Item post={mockPost} onLike={mockOnLike} onDelete={mockOnDelete} />
    );
  });

  test("renders post title correctly", () => {
    const title = screen.getByText("Newly released course");
    expect(title).toBeInTheDocument();
  });

  test("renders the correct number of likes", async () => {
    const likeElement = screen.getByText(`👍 ${mockPost.likes}`);

    expect(likeElement).toBeInTheDocument();
  });

  test("calls onLike when like button is clicked", async () => {
    const likeButton = screen.getByRole("button", {
      name: `👍 ${mockPost.likes}`,
    });

    await user.click(likeButton);
    expect(mockOnLike).toHaveBeenCalledTimes(1);
    expect(mockOnLike).toHaveBeenCalledWith(mockPost.id);
  });

  test("calls onDelete when delete button is clicked", async () => {
    const deleteButton = screen.getByRole("button", {
      name: /delete/i,
    });

    await user.click(deleteButton);
    expect(mockOnDelete).toHaveBeenCalledTimes(1);
    expect(mockOnDelete).toHaveBeenCalledWith(mockPost.id);
  });
});
