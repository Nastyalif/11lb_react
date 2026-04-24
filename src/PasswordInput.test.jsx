import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { PasswordInput } from "./PasswordInput";

describe("PasswordInput", () => {
  it("рендерить поле пароля та кнопку", () => {
    render(<PasswordInput />);
    expect(screen.getByTestId("password-field")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /показати\/приховати/i })).toBeInTheDocument();
    expect(screen.getByTestId("password-field")).toHaveAttribute("type", "password");
  });

  it("клік по кнопці перемикає type між password і text", async () => {
    const user = userEvent.setup();
    render(<PasswordInput />);
    const input = screen.getByTestId("password-field");
    const button = screen.getByRole("button", { name: /показати\/приховати/i });

    await user.click(button);
    expect(input).toHaveAttribute("type", "text");

    await user.click(button);
    expect(input).toHaveAttribute("type", "password");
  });
});
