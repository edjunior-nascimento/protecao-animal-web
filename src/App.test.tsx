import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { App } from "./App";

test("renders the animal protection website header", () => {
  render(<App />);
  expect(
    screen.getByRole("link", { name: "logo proteção animal" }),
  ).toBeInTheDocument();
});

test("navigates to the donation page from the footer", async () => {
  window.scrollTo = jest.fn();
  window.history.pushState({}, "", "/");

  render(<App />);
  await userEvent.click(
    screen.getByRole("link", { name: "Doe qualquer valor" }),
  );

  expect(
    screen.getByRole("heading", { name: "Faça sua doação" }),
  ).toBeInTheDocument();
  expect(window.location.pathname).toBe("/doacao");
  expect(window.scrollTo).toHaveBeenCalledWith(0, 0);
});
