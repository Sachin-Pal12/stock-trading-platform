import React from "react";
import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import Funds from "./Funds";

describe("Funds Component", () => {
  test("renders funds info and buttons", () => {
    render(
      <BrowserRouter>
        <Funds />
      </BrowserRouter>
    );

    // Verify presence of static texts
    expect(screen.getByText("Instant, zero-cost fund transfers with UPI")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Add funds" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Withdraw" })).toBeInTheDocument();

    // Verify financial table labels
    expect(screen.getByText("Available margin")).toBeInTheDocument();
    expect(screen.getByText("Used margin")).toBeInTheDocument();
    expect(screen.getByText("Available cash")).toBeInTheDocument();

    // Verify specific balances
    expect(screen.getAllByText("4,043.10").length).toBe(3);
    expect(screen.getByText("3,757.30")).toBeInTheDocument();

    // Verify commodity account message
    expect(screen.getByText("You don't have a commodity account")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Open Account" })).toBeInTheDocument();
  });
});
