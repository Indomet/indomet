import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ContactSection } from "@/components/ContactSection";
import { IndometHeader } from "@/components/IndometHeader";
import { COPY } from "@/lib/i18n";

describe("Contact and menu controls", () => {
  it("focuses the first invalid contact field and connects its error", () => {
    render(<ContactSection lang="sv" copy={COPY.sv.contact} selectedService="website" onChangeService={vi.fn()} />);
    fireEvent.submit(screen.getByRole("button", { name: COPY.sv.contact.submit }).closest("form")!);
    const name = screen.getByLabelText(`${COPY.sv.contact.nameLabel} *`);
    expect(name).toHaveFocus();
    expect(name).toHaveAttribute("aria-describedby", "contact-name-error");
    expect(document.getElementById("contact-name-error")).toHaveTextContent(COPY.sv.contact.errors["name_short"]!);
  });
  it("closes the mobile menu with Escape and restores focus", () => {
    render(<IndometHeader lang="sv" copy={COPY.sv.nav} onChangeLang={vi.fn()} />);
    const menu = screen.getByRole("button", { name: COPY.sv.nav.menuLabel });
    fireEvent.click(menu);
    expect(menu).toHaveAttribute("aria-expanded", "true");
    fireEvent.keyDown(document, { key: "Escape" });
    expect(menu).toHaveAttribute("aria-expanded", "false");
    expect(menu).toHaveFocus();
  });
});
