import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect} from "vitest";
import ImageSlider from "../Components/ImageSlider";

describe("Image Slider", () => {
  const mockImages = ["/Images/B.webp", "/Images/G.webp", "/Images/C.webp", "/Images/D.webp"];

  it("renders the correct number of images", () => {
    render(<ImageSlider images={mockImages} />);

    // Check that all images are rendered by finding their 'alt' text
    const images = screen.getAllByAltText("slider");
    expect(images).toHaveLength(mockImages.length);
  });

  it("navigates images when arrow buttons are clicked", async () => {
    const user = userEvent.setup();
    render(<ImageSlider images={mockImages} />);

    // Find the 'Next' arrow button (the right arrow ❯)
    const nextButton = screen.getByRole("button", { name: /❯/ });
    
    // Initial check: first image should be active
    const firstImage = screen.getAllByAltText("slider")[0];
    expect(firstImage).toHaveClass("active");

    // Click to move to the next image
    await user.click(nextButton);

    // Verify the second image becomes active
    const secondImage = screen.getAllByAltText("slider")[1];
    expect(secondImage).toHaveClass("active");
  });
});