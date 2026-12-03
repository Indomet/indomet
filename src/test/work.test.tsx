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
});
