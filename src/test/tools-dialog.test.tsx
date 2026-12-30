import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { IndometHeader } from "@/components/IndometHeader";
import { COPY } from "@/lib/i18n";
import { TOOLS_LIST } from "@/lib/tools";

describe("Tools dialog in header", () => {
  it("stays closed by default and opens all listed external links when clicked", () => {
    render(<IndometHeader lang="sv" copy={COPY.sv.nav} onChangeLang={vi.fn()} />);

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: COPY.sv.nav.tools }));
    const dialog = screen.getByRole("dialog");

    const list = within(dialog).getByRole("list");
    const links = within(list).getAllByRole("link");
    expect(links).toHaveLength(TOOLS_LIST.length);
    for (const link of links) {
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
    }
  });

  it("filters tools by category and renders English labels when lang is en", () => {
    render(<IndometHeader lang="en" copy={COPY.en.nav} onChangeLang={vi.fn()} />);

    fireEvent.click(screen.getByRole("button", { name: COPY.en.nav.tools }));
    const dialog = screen.getByRole("dialog");

    fireEvent.click(within(dialog).getByRole("tab", { name: /Sweden/i }));
    const list = within(dialog).getByRole("list");
    const swedenCount = TOOLS_LIST.filter((t) => t.category === "sweden").length;
    expect(within(list).getAllByRole("link")).toHaveLength(swedenCount);
  });
});
