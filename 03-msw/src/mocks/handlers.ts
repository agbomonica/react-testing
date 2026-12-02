import { http, HttpResponse } from "msw";

import { PostWithoutId, type Post } from "../hooks/usePosts";

const API_URL = "http://localhost:4000/posts";

export let posts: Post[] = [
  {
    id: "1",
    title: "Christmas Coupons",
    likes: 3,
  },
  {
    id: "2",
    title: "JS Course Updates",
    likes: 12,
  },
];

// In test mode, http intercepts real API requests and handles them
// HttpResponse sends a response back to the client
// Mocked API calls are defined in a handler array

export const handlers = [
  http.get(API_URL, async () => {
    return HttpResponse.json(posts);
  }),

  http.post(API_URL, async ({ request }) => {
    const newPost = (await request.json()) as PostWithoutId;

    const newPostWithId = { id: Date.now().toString(), ...newPost };

    posts.push(newPostWithId);

    return HttpResponse.json(newPostWithId, { status: 201 });
  }),

  http.put(`${API_URL}/:id`, async ({ params, request }) => {
    const { id } = params;

    const updatedPost = (await request.json()) as Post;

    const index = posts.findIndex((post) => post.id === id);

    posts[index] = updatedPost;

    return HttpResponse.json(updatedPost, { status: 200 });
  }),

  http.delete(`${API_URL}/:id`, async ({ params }) => {
    const { id } = params;
    posts = posts.filter((post) => post.id !== id);

    return HttpResponse.json(null, { status: 200 });
  }),
];

export const getErrorHandler = [
  http.get(API_URL, () => {
    return HttpResponse.json(
      { message: "Failed to fetch posts" },
      { status: 500 }
    );
  }),
];

export const createErrorHandler = [
  http.post(API_URL, () => {
    return HttpResponse.json(
      { message: "Failed to create post" },
      { status: 400 }
    );
  }),
];

export const updateErrorHandler = [
  http.put(`${API_URL}/:id`, () => {
    return HttpResponse.json(
      { message: "Failed to update post" },
      { status: 400 }
    );
  }),
];

export const deleteErrorHandler = [
  http.delete(`${API_URL}/:id`, () => {
    return HttpResponse.json(
      { message: "Failed to delete post" },
      { status: 400 }
    );
  }),
];
