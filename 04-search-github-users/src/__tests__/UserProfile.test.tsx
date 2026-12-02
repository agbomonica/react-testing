import { render, screen } from "@testing-library/react";
import { ApolloProvider } from "@apollo/client/react";

import UserProfile from "@/components/user/UserProfile";
import client from "@/apolloClient";

// Mock chart default components
vi.mock("@/components/charts/ForkedRepos", () => ({
  default: () => <div>Forked Repos</div>,
}));

vi.mock("@/components/charts/PopularLanguages", () => ({
  default: () => <div>Popular Languages</div>,
}));

vi.mock("@/components/charts/PopularRepos", () => ({
  default: () => <div>Popular Repos</div>,
}));

const renderUserProfile = (userName: string) => {
  render(
    <ApolloProvider client={client}>
      <UserProfile userName={userName} />
    </ApolloProvider>
  );
};

describe("UserProfile Component", () => {
  test("renders UserProfile component correctly", async () => {
    const userName = "john.doe";
    renderUserProfile(userName);

    // MSW returns "name": "userName" as response
    expect(await screen.findByText(userName)).toBeInTheDocument();

    expect(await screen.findByRole("img")).toHaveAttribute(
      "src",
      `https://github.com/images/${userName}.jpg`
    );

    expect(
      await screen.findByText(/full-stack developer/i)
    ).toBeInTheDocument();

    expect(await screen.findByRole("link")).toHaveAttribute(
      "href",
      `https://github.com/${userName}`
    );
  });

  test("renders error message when request fails", async () => {
    const userName = "request-error";
    renderUserProfile(userName);

    expect(await screen.findByText(/request failed/i)).toBeInTheDocument();
  });

  test("renders error message when user not found", async () => {
    const userName = "invalid-username";
    renderUserProfile(userName);

    expect(
      await screen.findByText(/could not resolve to a user/i)
    ).toBeInTheDocument();
  });
});
