import { createFileRoute, useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  Code2,
  Film,
  Globe,
  Palette,
  Share2,
  Tv,
  Wrench,
} from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { ContactSection } from "@/components/ContactSection";
import { IndometHeader } from "@/components/IndometHeader";
import { WorkAndSocials } from "@/components/WorkAndSocials";
import type { ServiceOption } from "@/lib/contact";
import { COPY, languageSearch, resolveLanguage, type Lang } from "@/lib/i18n";
import { PORTFOLIO_IMAGES } from "@/lib/portfolio-images";

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { lang?: Lang } => {
    const raw = search["lang"];
    if (raw === "sv" || raw === "en") {
      return { lang: raw };
    }
    return {};
  },
  loaderDeps: ({ search }) => ({ lang: resolveLanguage(search.lang) }),
  loader: ({ deps }) => ({ lang: deps.lang }),
  head: ({ loaderData }) => {
    const lang = loaderData?.lang ?? "sv";
    const copy = COPY[lang];
    const canonicalUrl = lang === "en" ? "https://indomet.se/?lang=en" : "https://indomet.se/";
    return {
      meta: [
        { title: copy.seo.title },
        { name: "description", content: copy.seo.description },
        { property: "og:title", content: copy.seo.title },
        { property: "og:description", content: copy.seo.description },
        { property: "og:type", content: "website" },
        { property: "og:url", content: canonicalUrl },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [
        { rel: "canonical", href: canonicalUrl },
        { rel: "alternate", hrefLang: "sv", href: "https://indomet.se/" },
        { rel: "alternate", hrefLang: "en", href: "https://indomet.se/?lang=en" },
        { rel: "alternate", hrefLang: "x-default", href: "https://indomet.se/" },
      ],
      scripts: [{ type: "application/ld+json", children: JSON.stringify({
        "@context": "https://schema.org", "@type": "Organization", name: "Indomet", url: "https://indomet.se",
        description: copy.seo.description,
        sameAs: ["https://www.tiktok.com/@indomet_toons", "https://www.instagram.com/indomet_toons/", "https://www.youtube.com/@indomet"],
        hasOfferCatalog: { "@type": "OfferCatalog", name: copy.services.heading,
          itemListElement: copy.services.items.map(item => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: item.title, description: item.description } })) },
      }) }],
    };
  },
  component: Index,
});

const SERVICE_ICONS: Record<ServiceOption, typeof Globe> = {
  website: Globe,
  cartoon: Film,
  social: Share2,
  branding: Palette,
  "tv-menu": Tv,
  brochure: BookOpen,
  technical: Wrench,
  other: Globe,
};

const ACCENT_BG = {
  primary: "bg-primary/8 text-primary",
  sun: "bg-primary/8 text-primary",
  mint: "bg-primary/8 text-primary",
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
        <section className="relative overflow-hidden border-b border-border pb-16 pt-12 sm:pb-20 sm:pt-20">
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14">
              <div>
                <p className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase text-primary">
                  <span className="h-2 w-2 rounded-full bg-ink/20" />
                  {copy.hero.eyebrow}
                </p>
                <h1 className="mt-6 max-w-2xl text-balance text-[2.65rem] font-semibold leading-[1.1] sm:text-6xl lg:text-[3.5rem] xl:text-[3.8rem]">
                  {copy.hero.headline}
                </h1>
                <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                  {copy.hero.pitch}
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button asChild size="lg" className="h-12 rounded-lg px-6 shadow-none">
                    <a href="#contact">
                      {copy.hero.getInTouch}
                      <ArrowRight />
                    </a>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    size="lg"
                    className="h-12 rounded-lg border-ink/15 bg-card px-6 shadow-none"
                  >
                    <a href="#work">{copy.hero.seeWork}</a>
                  </Button>
                </div>
                <p className="mt-7 flex items-center gap-2 text-sm font-medium text-muted-foreground">
                  <Code2 className="h-4 w-4 text-primary" />
                  {copy.about.note}
                </p>
              </div>

              <div>
                <div className="overflow-hidden rounded-xl border border-ink/10 bg-card p-2 shadow-xl shadow-ink/5">
                  <div className="flex h-9 items-center gap-1.5 px-3">
                    <span className="h-2 w-2 rounded-full bg-ink/20" />
                    <span className="h-2 w-2 rounded-full bg-ink/20" />
                    <span className="h-2 w-2 rounded-full bg-ink/20" />
                    <span className="ml-3 text-xs font-medium text-muted-foreground">
                      {copy.work.macs.title}
                    </span>
                  </div>
                  <img
                    src={PORTFOLIO_IMAGES.macs.src}
                    srcSet={PORTFOLIO_IMAGES.macs.srcSet}
                    sizes="(min-width: 1280px) 580px, (min-width: 1024px) 44vw, 92vw"
                    alt={copy.work.macs.imgAlt}
                    width={PORTFOLIO_IMAGES.macs.width}
                    height={PORTFOLIO_IMAGES.macs.height}
                    fetchPriority="high"
                    className="aspect-[16/10] w-full rounded-lg object-cover object-top"
                  />
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-4">
                  {[
                    {
                      image: PORTFOLIO_IMAGES.tvMenus,
                      alt: copy.work.tvMenus.imgAlt,
                      title: copy.work.tvMenus.tag,
                      bgClass: "bg-ink",
                    },
                    {
                      image: PORTFOLIO_IMAGES.brochure,
                      alt: copy.work.brochure.imgAlt,
                      title: copy.work.brochure.tag,
                      bgClass: "bg-card",
                    },
                  ].map((project) => (
                    <a
                      href="#work"
                      key={project.title}
                      className="overflow-hidden rounded-lg border border-ink/10 bg-card transition-colors hover:border-primary/40"
                    >
                      <img
                        src={project.image.src}
                        srcSet={project.image.srcSet}
                        sizes="(min-width: 1280px) 286px, (min-width: 1024px) 22vw, 45vw"
                        alt={project.alt}
                        width={project.image.width}
                        height={project.image.height}
                        className={`aspect-[16/10] w-full object-contain ${project.bgClass}`}
                      />
                      <p className="px-3 py-3 text-xs font-semibold sm:px-4 sm:text-sm">
                        {project.title}
                      </p>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section aria-label={copy.audience.heading} className="border-b border-border bg-card py-7">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 sm:px-6 lg:grid-cols-4">
            {[{ value: lang === "sv" ? "199,8K" : "199.8K", label: lang === "sv" ? "TikTok-följare" : "TikTok followers", detail: "" },
              { value: lang === "sv" ? "14,5K" : "14.5K", label: lang === "sv" ? "YouTube-prenumeranter" : "YouTube subscribers", detail: "" },
              { value: lang === "sv" ? "8 990" : "8,990", label: lang === "sv" ? "Instagram-följare" : "Instagram followers", detail: "" },
              { value: lang === "sv" ? "2,8M" : "2.8M", label: copy.audience.likes, detail: "" }].map(stat => (
                <div key={stat.label} className="border-l border-border pl-5">
                  <p className="text-2xl font-semibold tracking-tight sm:text-3xl">{stat.value}</p>
                  <p className="mt-1 text-xs font-medium text-muted-foreground">{stat.label}</p>
                  {stat.detail ? <span className="sr-only">{stat.detail}</span> : null}
                </div>
              ))}
          </div>
        </section>

        <section id="services" className="scroll-mt-20 bg-card py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid gap-4 lg:grid-cols-2 lg:items-end">
              <h2 className="max-w-xl text-balance text-4xl font-semibold leading-tight sm:text-5xl">
                {copy.services.heading}
              </h2>
              <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg lg:justify-self-end">
                {copy.services.intro}
              </p>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {copy.services.items.map((item) => {
                const Icon = SERVICE_ICONS[item.id];
                const isTechnical = item.id === "technical";
                return (
                  <a
                    key={item.id}
                    href="#contact"
                    onClick={() => setSelectedService(item.id)}
                    className={`group rounded-xl border p-6 transition-colors duration-200 ${
                      isTechnical
                        ? "border-ink bg-ink text-background sm:col-span-2 lg:col-span-3 lg:flex lg:items-center lg:gap-8 lg:px-8"
                        : "border-border bg-card text-foreground hover:border-primary/40 hover:bg-background"
                    }`}
                  >
                    <span
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${ACCENT_BG[item.accent]}`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <div className={`mt-5 ${isTechnical ? "lg:mt-0 lg:flex-1" : ""}`}>
                      <h3 className="text-xl font-semibold">{item.title}</h3>
                      <p
                        className={`mt-2 max-w-3xl text-sm leading-relaxed ${
                          isTechnical ? "text-background/70" : "text-muted-foreground"
                        }`}
                      >
                        {item.description}
                      </p>
                    </div>
                    {isTechnical ? (
                      <span className="mt-5 inline-flex h-10 w-10 items-center justify-center rounded-full bg-background/10 lg:mt-0">
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </span>
                    ) : null}
                  </a>
                );
              })}
            </div>
          </div>
        </section>

        <WorkAndSocials work={copy.work} socials={copy.socials} />

        <section id="about" className="scroll-mt-20 py-20 sm:py-28">
          <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-20">
            <div className="min-w-0 lg:col-span-5">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-sun text-foreground">
                <Code2 className="h-6 w-6" />
              </span>
              <h2 className="mt-6 break-words text-3xl font-semibold leading-tight sm:text-4xl">
                {copy.about.heading}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
                {copy.about.body}
              </p>
              <p className="mt-6 inline-flex rounded-lg bg-surface-warm px-4 py-2 text-sm font-semibold text-foreground">
                {copy.about.note}
              </p>
            </div>

            <div className="lg:col-span-7">
              <h2 className="text-2xl font-semibold sm:text-3xl">{copy.steps.heading}</h2>
              <ol className="mt-8 border-t border-border">
                {copy.steps.items.map((step) => (
                  <li
                    key={step.number}
                    className="grid gap-3 border-b border-border py-6 sm:grid-cols-[3rem_1fr] sm:gap-5"
                  >
                    <span className="font-display text-sm font-semibold text-primary">
                      {step.number}
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold">{step.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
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

      <footer className="border-t border-background/15 bg-ink py-10 text-background">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6">
          <div>
            <p className="font-display text-lg font-semibold">Indomet</p>
            <p className="mt-1 text-sm text-background/60">{copy.footer.tagline}</p>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-sm font-semibold">
            <a
              href="https://www.tiktok.com/@indomet_toons"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-sun"
            >
              TikTok
            </a>
            <a
              href="https://www.instagram.com/indomet_toons/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-sun"
            >
              Instagram
            </a>
            <a
              href="https://www.youtube.com/@indomet"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-sun"
            >
              YouTube
            </a>
            <a
              href="https://play.google.com/store/apps/details?id=com.indomet.colormatch"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-sun"
            >
              Google Play
            </a>
          </div>
        </div>
        <div className="mx-auto mt-8 max-w-7xl border-t border-background/10 px-4 pt-6 text-xs text-background/50 sm:px-6">
          © {new Date().getFullYear()} {copy.footer.rights}
        </div>
      </footer>
    </div>
  );
}
