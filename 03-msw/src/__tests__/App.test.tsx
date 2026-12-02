import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import App from "../App";
import { getFormElements } from "./Form.test";
import server from "../mocks/server";
import {
  posts,
  getErrorHandler,
  createErrorHandler,
  updateErrorHandler,
  deleteErrorHandler,
} from "../mocks/handlers";

// Create New Post Explained
// When the add post button is clicked, handleCreate is invoked and axios.post() is intercepted by http.post()
// The handler receives extract the request payload (params, body etc.) from axios, create a post ID and push the new post into its local DB.

// When you log <App/> in the DOM, the List and Item components are not initially present so we use findBy for testing the mocked API calls
// The text matcher for the like button is dynamic & not hard coded
// The text matcher for the error handler should be the message defined in usePost.ts
// In test mode, fetchPosts() will return all posts from the handler's local DB

describe("App Component", () => {
  test("renders the App component", () => {
    render(<App />);
    expect(screen.getByText(/posts manager/i)).toBeInTheDocument();
  });

  test("fetches posts on mount", async () => {
    render(<App />);
    expect(await screen.findByText(/christmas coupons/i)).toBeInTheDocument();
    expect(await screen.findByText(/js course updates/i)).toBeInTheDocument();
  });

  test("Creates and add new post to list", async () => {
    render(<App />);
    const user = userEvent.setup();
    const { input, submitButton } = getFormElements();

    await user.type(input, "Coupon expiry date");
    await user.click(submitButton);

    expect(await screen.findByText(/coupon expiry date/i)).toBeInTheDocument();
  });

  test("Update first post", async () => {
    render(<App />);
    const user = userEvent.setup();

    const likeButtonBefore = await screen.findByRole("button", {
      name: `👍 ${posts[0].likes}`,
    });

    await user.click(likeButtonBefore);

    const likeButtonAfter = await screen.findByRole("button", {
      name: `👍 ${posts[0].likes}`,
    });
    expect(likeButtonAfter).toBeInTheDocument();
  });

  test("Delete last post", async () => {
    render(<App />);
    const user = userEvent.setup();

    const postsBeforeDelete = await screen.findAllByRole("article");
    expect(postsBeforeDelete).toHaveLength(3);

    const lastPost = postsBeforeDelete[2];

    const deleteButton = within(lastPost).getByRole("button", {
      name: /delete/i,
    });
    await user.click(deleteButton);

    const postsAfterDelete = await screen.findAllByRole("article");
    expect(postsAfterDelete).toHaveLength(2);
  });

  test("shows error message when fetching all posts fails", async () => {
    server.use(...getErrorHandler);
    render(<App />);

    const errorElement = await screen.findByText(/failed to fetch posts/i);
    expect(errorElement).toBeInTheDocument();
  });

  test("shows error message when creating a post fails", async () => {
    const user = userEvent.setup();
    server.use(...createErrorHandler);
    render(<App />);

    const { input, submitButton } = getFormElements();

    await user.type(input, "Coupon expiry date");
    await user.click(submitButton);

    const errorElement = await screen.findByText(/failed to create post/i);
    expect(errorElement).toBeInTheDocument();
  });

  test("shows error message when updating the first post fails", async () => {
    const user = userEvent.setup();
    server.use(...updateErrorHandler);
    render(<App />);

    const likeButton = await screen.findByRole("button", {
      name: `👍 ${posts[0].likes}`,
    });

    await user.click(likeButton);

    const errorElement = await screen.findByText(/failed to like post/i);
    expect(errorElement).toBeInTheDocument();
  });

  test("shows error message when deleting the first post fails", async () => {
    const user = userEvent.setup();
    server.use(...deleteErrorHandler);
    render(<App />);

    const allPosts = await screen.findAllByRole("article");
    const firstPost = allPosts[0];

    const deleteButton = within(firstPost).getByRole("button", {
      name: /delete/i,
    });
    await user.click(deleteButton);

    const errorElement = await screen.findByText(/failed to delete post/i);
    expect(errorElement).toBeInTheDocument();
  });
});
