import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect } from "vitest";
import { MemoryRouter } from "react-router-dom";
import Header from "../Components/Header";

describe("Header Component", () => {
  it("toggles the navigation menu class when hamburger is clicked", async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <Header />
      </MemoryRouter>
    );

    // 1. Get the sidebar and the menu icon
    const sidebar = screen.getByTestId("sidebar");
    // We use a div role since your menu-icon is a div
    const hamburger = screen.getByText("☰"); 

    // 2. Verify it is initially closed (does not have the 'open' class)
    expect(sidebar).not.toHaveClass("open");

    // 3. Click the icon
    await user.click(hamburger);

    // 4. Verify the 'open' class is now applied
    expect(sidebar).toHaveClass("open");
  });
});