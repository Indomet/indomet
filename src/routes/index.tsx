import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ArrowDownRight, Code2, Film, Globe, Palette, Share2, Tv } from "lucide-react";
import { useEffect, useState } from "react";

import macsImg from "@/assets/macs-gatukok.png";
import gameImg from "@/assets/chroma-rush.png";
import menuImg from "@/assets/tv-menu-showcase.png";
import { Button } from "@/components/ui/button";
import { ContactSection } from "@/components/ContactSection";
import { IndometHeader } from "@/components/IndometHeader";
import { WorkAndSocials } from "@/components/WorkAndSocials";
import type { ServiceOption } from "@/lib/contact";
import { COPY, languageSearch, resolveLanguage, type Lang } from "@/lib/i18n";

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
      { title: "Indomet — Webbplatser, animationer, TV-menyer & varumärken" },
      {
        name: "description",
        content:
          "Webbplatser, animerade videor, innehåll för sociala medier, logotyper och TV-menyer för restauranger och småföretag — byggt av en mjukvaruutvecklare.",
      },
      {
        property: "og:title",
        content: "Indomet — Webbplatser, animationer, TV-menyer & varumärken",
      },
      {
        property: "og:description",
        content:
          "Webbplatser, animerade videor, sociala medier, logotyper och TV-menyer för småföretag.",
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
  const lang = resolveLanguage(search.lang);
  const copy = COPY[lang];
  const [selectedService, setSelectedService] = useState<ServiceOption>("website");

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  function handleChangeLang(next: Lang) {
    void navigate({
      search: languageSearch(next),
      replace: true,
      resetScroll: false,
    });
  }

  return (
    <div id="top" className="min-h-screen bg-background text-foreground">
      <IndometHeader lang={lang} copy={copy.nav} onChangeLang={handleChangeLang} />

      <main>
        <section className="overflow-x-clip pt-12 sm:pt-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mx-auto max-w-3xl text-center">
              <p className="inline-flex rounded-full border border-ink/20 bg-sun px-3.5 py-1.5 font-display text-xs font-bold uppercase text-foreground">
                {copy.hero.eyebrow}
              </p>
              <h1 className="mt-5 text-6xl font-semibold leading-none sm:text-8xl">
                Indomet<span className="text-primary">.</span>
              </h1>
              <p className="mx-auto mt-5 max-w-2xl font-display text-2xl font-medium leading-snug sm:text-3xl">
                {copy.hero.headline}
              </p>
              <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                {copy.hero.pitch}
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <Button asChild size="lg" className="h-12 shadow-none">
                  <a href="#contact">
                    {copy.hero.getInTouch}
                    <ArrowDownRight />
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg" className="h-12 shadow-none">
                  <a href="#work">{copy.hero.seeWork}</a>
                </Button>
              </div>
            </div>
            <div className="mt-12 grid grid-cols-3 gap-3 pb-10 sm:gap-5 sm:pb-14">
              {[
                {
                  image: macsImg,
                  alt: copy.work.macs.imgAlt,
                  title: copy.work.macs.title,
                  tag: copy.work.macs.tag,
                },
                {
                  image: gameImg,
                  alt: copy.work.chroma.imgAlt,
                  title: copy.work.chroma.title,
                  tag: copy.work.chroma.tag,
                },
                {
                  image: menuImg,
                  alt: copy.work.tvMenus.imgAlt,
                  title: copy.work.tvMenus.title,
                  tag: copy.work.tvMenus.tag,
                },
              ].map((project) => (
                <a key={project.title} href="#work" className="group min-w-0">
                  <div className="aspect-[16/8] overflow-hidden rounded-md bg-secondary">
                    <img
                      src={project.image}
                      alt={project.alt}
                      className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <p className="mt-3 text-xs text-muted-foreground">{project.tag}</p>
                  <p className="mt-1 text-xs font-semibold sm:text-sm">{project.title}</p>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section
          id="services"
          className="scroll-mt-20 border-y border-border bg-surface-warm py-16 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-semibold  sm:text-4xl">{copy.services.heading}</h2>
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
                    className="ink-card ink-card-hover group flex flex-col p-6"
                  >
                    <span
                      className={`flex h-11 w-11 items-center justify-center rounded-lg border border-ink/20 ${ACCENT_BG[item.accent]}`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-5 text-xl font-bold">{item.title}</h3>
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
              <span className="flex h-12 w-12 items-center justify-center rounded-md border border-border bg-sun text-foreground">
                <Code2 className="h-6 w-6" />
              </span>
              <h2 className="mt-5 text-3xl font-semibold  sm:text-4xl">{copy.about.heading}</h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                {copy.about.body}
              </p>
              <p className="mt-4 font-display text-sm font-bold text-primary">{copy.about.note}</p>
            </div>

            <div className="lg:col-span-7">
              <h2 className="text-2xl font-semibold  sm:text-3xl">{copy.steps.heading}</h2>
              <ol className="mt-6 space-y-4">
                {copy.steps.items.map((step) => (
                  <li
                    key={step.number}
                    className="flex items-start gap-5 border-b border-border py-5"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-border bg-primary font-display text-sm font-semibold text-primary-foreground">
                      {step.number}
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold">{step.title}</h3>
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

      <footer className="border-t border-border bg-background py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6">
          <div>
            <p className="font-display text-lg font-semibold">Indomet</p>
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
