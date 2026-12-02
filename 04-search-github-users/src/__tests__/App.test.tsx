import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ApolloProvider } from "@apollo/client/react";

import App from "@/App";
import client from "@/apolloClient";

vi.mock("@/components/charts/ForkedRepos", () => ({
  default: () => <div>Forked Repos</div>,
}));

vi.mock("@/components/charts/PopularLanguages", () => ({
  default: () => <div>Popular Languages</div>,
}));

vi.mock("@/components/charts/PopularRepos", () => ({
  default: () => <div>Popular Repos</div>,
}));

const renderApp = () => {
  render(
    <ApolloProvider client={client}>
      <App />
    </ApolloProvider>
  );
};

describe("App Integration", () => {
  const user = userEvent.setup();

  test("should update user profile after search", async () => {
    renderApp();

    expect(await screen.findByText("quincylarson")).toBeInTheDocument();

    const searchInput = screen.getByRole("textbox", { name: /search/i });
    await user.clear(searchInput);
    await user.type(searchInput, "john.doe");
    const submitButton = screen.getByRole("button", { name: /search/i });
    await user.click(submitButton);

    expect(await screen.findByText("john.doe")).toBeInTheDocument();
    expect(await screen.findByRole("img")).toHaveAttribute(
      "src",
      "https://github.com/images/john.doe.jpg"
    );
    expect(await screen.findByRole("link")).toHaveAttribute(
      "href",
      "https://github.com/john.doe"
    );
  });

  test("should show error for invalid username", async () => {
    renderApp();
    const searchInput = screen.getByRole("textbox", { name: /search/i });
    await user.clear(searchInput);
    await user.type(searchInput, "invalid-username");
    const submitButton = screen.getByRole("button", { name: /search/i });
    await user.click(submitButton);

    expect(
      await screen.findByText(/could not resolve to a user/i)
    ).toBeInTheDocument();
  });

  test("should show error when request fails", async () => {
    renderApp();
    const searchInput = screen.getByRole("textbox", { name: /search/i });
    await user.clear(searchInput);
    await user.type(searchInput, "request-error");
    const submitButton = screen.getByRole("button", { name: /search/i });
    await user.click(submitButton);

    expect(await screen.findByText(/request failed/i)).toBeInTheDocument();
  });
});
