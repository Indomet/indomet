import { render, screen } from "@testing-library/react";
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
