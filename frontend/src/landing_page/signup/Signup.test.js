import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import Signup from "./Signup";

// Mock localStorage and window.location
const mockSetItem = jest.fn();
Object.defineProperty(window, "localStorage", {
  value: {
    setItem: mockSetItem,
  },
  writable: true,
});

const originalLocation = window.location;

beforeAll(() => {
  delete window.location;
  window.location = { href: "" };
});

afterAll(() => {
  window.location = originalLocation;
});

describe("Signup Component", () => {
  beforeEach(() => {
    mockSetItem.mockClear();
    window.location.href = "";
  });

  test("renders signup form and elements", () => {
    render(<Signup />);
    expect(screen.getByText("Join 1.5+ crore investors")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Mobile number")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Continue" })).toBeInTheDocument();
  });

  test("shows error when mobile number is empty", () => {
    render(<Signup />);
    const button = screen.getByRole("button", { name: "Continue" });
    fireEvent.click(button);

    expect(screen.getByText("Mobile number is required.")).toBeInTheDocument();
  });

  test("shows error when mobile number is invalid", () => {
    render(<Signup />);
    const input = screen.getByPlaceholderText("Mobile number");
    const button = screen.getByRole("button", { name: "Continue" });

    fireEvent.change(input, { target: { value: "123" } });
    fireEvent.click(button);

    expect(screen.getByText("Please enter a valid 10-digit mobile number.")).toBeInTheDocument();
  });

  test("redirects and saves to localStorage when mobile number is valid", () => {
    render(<Signup />);
    const input = screen.getByPlaceholderText("Mobile number");
    const button = screen.getByRole("button", { name: "Continue" });

    fireEvent.change(input, { target: { value: "9876543210" } });
    fireEvent.click(button);

    expect(mockSetItem).toHaveBeenCalledWith("userMobile", "9876543210");
    expect(window.location.href).not.toBe("");
  });
});
