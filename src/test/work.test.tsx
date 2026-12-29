import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { WorkAndSocials } from "@/components/WorkAndSocials";
import { COPY } from "@/lib/i18n";

describe("Featured work", () => {
  it("shows the private TV menu and brochure examples without linking to them", () => {
    render(<WorkAndSocials work={COPY.sv.work} socials={COPY.sv.socials} />);

    expect(screen.getByRole("img", { name: COPY.sv.work.tvMenus.imgAlt })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: COPY.sv.work.brochure.imgAlt })).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: COPY.sv.work.tvMenus.cta })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: COPY.sv.work.brochure.cta })).not.toBeInTheDocument();
  });

  it("serves responsive multi-width srcset images to avoid browser downscaling pixelation", () => {
    render(<WorkAndSocials work={COPY.sv.work} socials={COPY.sv.socials} />);

    for (const alt of [
      COPY.sv.work.macs.imgAlt,
      COPY.sv.work.tvMenus.imgAlt,
      COPY.sv.work.brochure.imgAlt,
    ]) {
      const img = screen.getByRole("img", { name: alt });
      expect(img.getAttribute("srcset")).toContain("720w");
      expect(img.getAttribute("srcset")).toContain("1600w");
      expect(img.getAttribute("sizes")).toBeTruthy();
    }
  });

  it("enlarges private examples locally without external links", () => {
    render(<WorkAndSocials work={COPY.sv.work} socials={COPY.sv.socials} />);
    for (const project of [COPY.sv.work.tvMenus, COPY.sv.work.brochure]) {
      fireEvent.click(screen.getByRole("button", { name: `${COPY.sv.work.enlarge}: ${project.title}` }));
      const dialog = screen.getByRole("dialog", { name: project.title });
      expect(within(dialog).getByRole("img", { name: project.imgAlt })).toBeInTheDocument();
      expect(within(dialog).queryAllByRole("link")).toHaveLength(0);
      fireEvent.click(within(dialog).getAllByRole("button", { name: COPY.sv.work.close })[0]!);
    }
  });

  it("links the animation channels including Instagram", () => {
    render(<WorkAndSocials work={COPY.sv.work} socials={COPY.sv.socials} />);

    expect(screen.getByRole("link", { name: /Instagram/i })).toHaveAttribute(
      "href",
      "https://www.instagram.com/indomet_toons/",
    );
    expect(screen.getByText(COPY.sv.socials.instagramStat)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /TikTok/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /YouTube/i })).toBeInTheDocument();
  });
});
