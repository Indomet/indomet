import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ArrowDownRight, Code2, Film, Globe, Palette, Share2, Tv } from "lucide-react";
import { useState } from "react";

import heroImg from "@/assets/indomet-hero.png";
import { ContactSection } from "@/components/ContactSection";
import { IndometHeader } from "@/components/IndometHeader";
import { WorkAndSocials } from "@/components/WorkAndSocials";
import type { ServiceOption } from "@/lib/contact";
import { COPY, type Lang } from "@/lib/i18n";

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { lang?: Lang } => {
    const raw = search["lang"];
    if (raw === "sv" || raw === "en") {
      return { lang: raw };
    }
    return {};
  },
  head: () => ({
    meta: [
      { title: "Indomet — Websites, Cartoons, TV Menus & Branding for Small Businesses" },
      {
        name: "description",
        content:
          "Websites, cartoon videos, social media content, logos, and TV menus built for restaurants and small businesses by a software engineer.",
      },
      {
        property: "og:title",
        content: "Indomet — Websites, Cartoons, TV Menus & Branding for Small Businesses",
      },
      {
        property: "og:description",
        content:
          "Websites, cartoon videos, social media content, logos, and TV menus built for small businesses.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const SERVICE_ICONS: Record<ServiceOption, typeof Globe> = {
  website: Globe,
  cartoon: Film,
  social: Share2,
  branding: Palette,
  "tv-menu": Tv,
  other: Globe,
};

const ACCENT_BG = {
  primary: "bg-primary text-primary-foreground",
  sun: "bg-sun text-foreground",
  mint: "bg-mint text-foreground",
} as const;

function Index() {
  const search = Route.useSearch();
  const navigate = useNavigate({ from: Route.fullPath });
  const lang: Lang = search.lang === "sv" ? "sv" : "en";
  const copy = COPY[lang];
  const [selectedService, setSelectedService] = useState<ServiceOption>("website");

  function handleChangeLang(next: Lang) {
    void navigate({
      search: next === "en" ? {} : { lang: "sv" },
      replace: true,
      resetScroll: false,
    });
  }

  return (
    <div id="top" className="min-h-screen bg-background text-foreground">
      <IndometHeader lang={lang} copy={copy.nav} onChangeLang={handleChangeLang} />

      <main>
        <section className="overflow-x-clip py-12 sm:py-20">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="inline-block rounded-full border-2 border-ink bg-sun px-3.5 py-1 font-display text-xs font-bold uppercase tracking-wide text-foreground">
                {copy.hero.eyebrow}
              </p>
              <h1 className="mt-5 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
                {copy.hero.headline}
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                {copy.hero.pitch}
              </p>
              <div className="mt-8 flex flex-wrap gap-3.5">
                <a
                  href="#contact"
                  className="ink-btn bg-primary px-6 py-3 text-base text-primary-foreground"
                >
                  {copy.hero.getInTouch}
                </a>
                <a
                  href="#work"
                  className="ink-btn bg-card px-6 py-3 text-base text-foreground"
                >
                  {copy.hero.seeWork}
                  <ArrowDownRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="ink-card overflow-hidden bg-card p-2">
                <img
                  src={heroImg}
                  alt={copy.hero.imgAlt}
                  className="h-auto w-full rounded-[0.9rem] object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <section
          id="services"
          className="scroll-mt-20 border-y-2 border-ink bg-surface-warm py-16 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
                {copy.services.heading}
              </h2>
              <p className="mt-3 text-base text-muted-foreground sm:text-lg">
                {copy.services.intro}
              </p>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {copy.services.items.map((item) => {
                const Icon = SERVICE_ICONS[item.id];
                return (
                  <a
                    key={item.id}
                    href="#contact"
                    onClick={() => setSelectedService(item.id)}
                    className="ink-card ink-card-hover flex flex-col p-6"
                  >
                    <span
                      className={`flex h-11 w-11 items-center justify-center rounded-xl border-2 border-ink ${ACCENT_BG[item.accent]}`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-5 text-xl font-extrabold">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </a>
                );
              })}
            </div>
          </div>
        </section>

        <WorkAndSocials
          work={copy.work}
          socials={copy.socials}
          onSelectService={setSelectedService}
        />

        <section id="about" className="scroll-mt-20 py-16 sm:py-24">
          <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-ink bg-sun text-foreground">
                <Code2 className="h-6 w-6" />
              </span>
              <h2 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl">
                {copy.about.heading}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                {copy.about.body}
              </p>
              <p className="mt-4 font-display text-sm font-bold text-primary">
                {copy.about.note}
              </p>
            </div>

            <div className="lg:col-span-7">
              <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                {copy.steps.heading}
              </h2>
              <ol className="mt-6 space-y-4">
                {copy.steps.items.map((step) => (
                  <li key={step.number} className="ink-card flex items-start gap-4 p-5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-ink bg-primary font-display text-sm font-extrabold text-primary-foreground">
                      {step.number}
                    </span>
                    <div>
                      <h3 className="text-lg font-extrabold">{step.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        {step.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <ContactSection
          lang={lang}
          copy={copy.contact}
          selectedService={selectedService}
          onChangeService={setSelectedService}
        />
      </main>

      <footer className="border-t-2 border-ink bg-background py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6">
          <div>
            <p className="font-display text-lg font-extrabold">Indomet</p>
            <p className="mt-1 text-sm text-muted-foreground">{copy.footer.tagline}</p>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-sm font-bold">
            <a
              href="https://www.tiktok.com/@indomet_toons"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary"
            >
              TikTok
            </a>
            <a
              href="https://www.youtube.com/@indomet"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary"
            >
              YouTube
            </a>
            <a
              href="https://www.instagram.com/indomet_toons"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary"
            >
              Instagram
            </a>
            <a
              href="https://play.google.com/store/apps/details?id=com.indomet.colormatch"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary"
            >
              Google Play
            </a>
          </div>
        </div>
        <div className="mx-auto mt-6 max-w-6xl px-4 text-xs text-muted-foreground sm:px-6">
          © {new Date().getFullYear()} {copy.footer.rights}
        </div>
      </footer>
    </div>
  );
}
