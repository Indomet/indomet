import { describe, expect, it } from "vitest";

import { COPY, languageSearch, resolveLanguage } from "@/lib/i18n";

describe("Website language", () => {
  it("uses Swedish when no language is specified", () => {
    expect(resolveLanguage(undefined)).toBe("sv");
  });

  it("uses English only when explicitly selected", () => {
    expect(resolveLanguage("en")).toBe("en");
    expect(resolveLanguage("sv")).toBe("sv");
  });

  it("keeps Swedish URLs clean and makes English shareable", () => {
    expect(languageSearch("sv")).toEqual({});
    expect(languageSearch("en")).toEqual({ lang: "en" });
  });

  it("offers technical help in both languages and in the contact form", () => {
    expect(COPY.sv.services.items.some((item) => item.id === "technical")).toBe(true);
    expect(COPY.en.services.items.some((item) => item.id === "technical")).toBe(true);
    expect(COPY.sv.contact.serviceOptions.technical).toBe("Teknisk hjälp för mitt företag");
    expect(COPY.en.contact.serviceOptions.technical).toBe("Technical help for my business");
  });

  it("includes brochure service and owner-supplied TikTok/YouTube follower stats in both languages", () => {
    expect(COPY.sv.services.items.some((item) => item.id === "brochure")).toBe(true);
    expect(COPY.en.services.items.some((item) => item.id === "brochure")).toBe(true);
    expect(COPY.sv.socials.tiktokStat).toContain("199,8K");
    expect(COPY.sv.socials.youtubeStat).toContain("14,5K");
    expect(COPY.en.socials.tiktokStat).toContain("199.8K");
    expect(COPY.en.socials.youtubeStat).toContain("14.5K");
  });
});
