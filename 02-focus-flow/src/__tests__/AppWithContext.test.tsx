import { render, screen } from "@testing-library/react";
import userEvent, { type UserEvent } from "@testing-library/user-event";

import { FlowContextProvider } from "../FlowContext";
import AppWithContext from "../AppWithContext";

const getFormElements = () => {
  return {
    titleInput: screen.getByRole("textbox", { name: /title/i }),
    descriptionInput: screen.getByRole("textbox", { name: /description/i }),
    categorySelect: screen.getByRole("combobox", { name: /category/i }),
    submitButton: screen.getByRole("button", { name: /add task/i }),
  };
};

const renderAppWithContext = () => {
  return render(
    <FlowContextProvider>
      <AppWithContext />
    </FlowContextProvider>
  );
};

const addNewItem = async (user: UserEvent) => {
  const { titleInput, descriptionInput, categorySelect, submitButton } =
    getFormElements();

  await user.type(titleInput, "v1 Review Meeting");
  await user.type(descriptionInput, "A demo of the flow app with the CTO");
  await user.selectOptions(categorySelect, "urgent");
  await user.click(submitButton);
};

describe("AppWithContext Component", () => {
  let user: UserEvent;

  beforeEach(() => {
    vi.clearAllMocks();
    user = userEvent.setup();
    renderAppWithContext();
  });

  test("renders heading and form elements correctly", () => {
    const heading = screen.getByRole("heading", {
      name: /focus flow/i,
      level: 1,
    });
    expect(heading).toBeInTheDocument();

    const elements = getFormElements();
    Object.values(elements).forEach((element) => {
      expect(element).toBeInTheDocument();
    });
  });

  // Test assertion checks both the length of items and presence of a newly added item
  test("add a new item when form is submitted", async () => {
    const cardsBefore = screen.queryAllByRole("article");
    expect(cardsBefore).toHaveLength(0);

    await addNewItem(user);

    const cardsAfter = screen.getAllByRole("article");
    expect(cardsAfter).toHaveLength(1);

    expect(screen.getByText("v1 Review Meeting")).toBeInTheDocument();
    expect(
      screen.getByText("A demo of the flow app with the CTO")
    ).toBeInTheDocument();
    expect(screen.getByText("urgent")).toBeInTheDocument();
  });

  test("handles deleting of an item", async () => {
    await addNewItem(user);
    const deleteButton = screen.getByRole("button", {
      name: /delete/i,
    });
    expect(deleteButton).toBeInTheDocument();

    await user.click(deleteButton);

    expect(screen.queryByText("v1 Review Meeting")).not.toBeInTheDocument();
    expect(screen.queryAllByRole("article")).toHaveLength(0);
  });
});
