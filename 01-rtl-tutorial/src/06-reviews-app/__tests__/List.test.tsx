import { render, screen } from "@testing-library/react";

import List from "../List";
import { type Review } from "../Sandbox";

const mockReviews: Review[] = [
  {
    email: "izzy@gmail.com",
    rating: "5",
    text: "The product looks amazing and easy to use",
  },
  {
    email: "john@yahoo.com",
    rating: "4",
    text: "Super cool app, can't wait to use it for my new business",
  },
];

describe("Review List Component", () => {
  test("renders heading correctly", () => {
    render(<List reviews={[]} />);

    const heading = screen.getByRole("heading", {
      name: /reviews/i,
      level: 2,
    });

    expect(heading).toBeInTheDocument();
  });

  test("renders 'No reviews yet' when reviews array is empty", () => {
    render(<List reviews={[]} />);

    const noReviewsMessage = screen.getByText(/no reviews yet/i);
    expect(noReviewsMessage).toBeInTheDocument();
  });

  test("renders reviews correctly when array is not empty", () => {
    render(<List reviews={mockReviews} />);

    mockReviews.forEach((review) => {
      expect(screen.getByText(review.email)).toBeInTheDocument();

      expect(screen.getByText(review.text)).toBeInTheDocument();
      
      const stars = "⭐".repeat(Number(review.rating));
      expect(screen.getByText(stars)).toBeInTheDocument();
    });
  });
});
