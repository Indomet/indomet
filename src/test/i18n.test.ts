import { describe, expect, it } from "vitest";

import { languageSearch, resolveLanguage } from "@/lib/i18n";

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
});
