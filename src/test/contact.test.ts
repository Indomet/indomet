import { describe, expect, it, vi } from "vitest";

import { FORMSUBMIT_ENDPOINT, submitContactForm, validateContactForm } from "@/lib/contact";

describe("Contact form validation", () => {
  it("accepts a valid small-business inquiry", () => {
    const result = validateContactForm({
      name: "Erik Holm",
      email: "erik@cornercafe.se",
      business: "Corner Café",
      service: "tv-menu",
      message: "We want two TV menu screens for our café counter.",
      website_trap: "",
    });

    expect(result.errors).toBeUndefined();
    expect(result.data?.service).toBe("tv-menu");
  });

  it("accepts brochure design inquiries", () => {
    const result = validateContactForm({
      name: "Karin Berg",
      email: "karin@pizzeria.se",
      business: "Bergs Pizzeria",
      service: "brochure",
      message: "We need a folded A4 takeaway menu brochure for print.",
      website_trap: "",
    });

    expect(result.errors).toBeUndefined();
    expect(result.data?.service).toBe("brochure");
  });

  it("accepts technical-help inquiries from small businesses", () => {
    const result = validateContactForm({
      name: "Johan Ek",
      email: "johan@butik.se",
      business: "Eks Butik",
      service: "technical",
      message: "We need help connecting our shop's digital tools and devices.",
      website_trap: "",
    });

    expect(result.errors).toBeUndefined();
    expect(result.data?.service).toBe("technical");
  });

  it("rejects empty name, invalid email, and too-short message", () => {
    const result = validateContactForm({
      name: "A",
      email: "not-an-email",
      business: "",
      service: "website",
      message: "Hi",
      website_trap: "",
    });

    expect(result.data).toBeUndefined();
    expect(result.errors?.name).toBe("name_short");
    expect(result.errors?.email).toBe("email_invalid");
    expect(result.errors?.message).toBe("message_short");
  });

  it("posts JSON payload to FormSubmit for tixgo.app@gmail.com", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ success: "true" }),
    });
    vi.stubGlobal("fetch", fetchMock);

    const res = await submitContactForm(
      {
        name: "Sara",
        email: "sara@bakery.se",
        business: "Sara's Bakery",
        service: "website",
        message: "Looking for a simple website with our menu and hours.",
        website_trap: "",
      },
      "Website for my business",
      "en",
    );

    expect(res).toEqual({ ok: true });
    expect(fetchMock).toHaveBeenCalledWith(
      FORMSUBMIT_ENDPOINT,
      expect.objectContaining({ method: "POST" }),
    );
    vi.unstubAllGlobals();
  });
});