import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Form from "../Pages/Contact";

describe("Contact Form Submission", () => {
  it("renders submit button", () => {
    render(<Form />);

    const button = screen.getByRole("button", { name: /submit/i });
    expect(button).toBeInTheDocument();
  });
});