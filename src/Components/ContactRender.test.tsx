import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Form from "../Pages/Contact";

describe("Contact Form", () => {
  it("renders all form inputs", () => {
    render(<Form />);

    expect(screen.getByPlaceholderText(/name/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/email address/i)).toBeInTheDocument();
    expect(
      screen.getByPlaceholderText(/please type your message/i)
    ).toBeInTheDocument();
  });
});