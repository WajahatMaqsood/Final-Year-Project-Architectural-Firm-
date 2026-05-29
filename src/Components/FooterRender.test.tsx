import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { MemoryRouter } from "react-router-dom"; // Essential for components using <Link>
import Footer from "../Components/Footer";

describe("Footer Component", () => {
  it("renders footer content and links", () => {
    render(
      <MemoryRouter>
        <Footer />
      </MemoryRouter>
    );

    // 1. Test for the Brand Title (using a partial text match)
    const brandTitle = screen.getByText(/HULM Architectural Design/i);
    expect(brandTitle).toBeInTheDocument();

    // 2. Test that the navigation links exist
    const homeLink = screen.getByRole("link", { name: /home/i });
    const aboutLink = screen.getByRole("link", { name: /about/i });
    const projectsLink = screen.getByRole("link", { name: /projects/i });
    const contactLink = screen.getByRole("link", { name: /contact/i });

    expect(homeLink).toBeInTheDocument();
    expect(aboutLink).toBeInTheDocument();
    expect(projectsLink).toBeInTheDocument();
    expect(contactLink).toBeInTheDocument();
  });
});