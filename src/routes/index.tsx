import { createFileRoute, useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Code2,
  Film,
  Globe,
  Lock,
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

const FOOTER_LINKS = [
  { label: "TikTok", href: "https://www.tiktok.com/@indomet_toons" },
  { label: "Instagram", href: "https://www.instagram.com/indomet_toons/" },
  { label: "YouTube", href: "https://www.youtube.com/@indomet" },
  { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.indomet.colormatch" },
];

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

  const sv = lang === "sv";
  const stats = [
    { platform: "TikTok", value: sv ? "199,8K" : "199.8K", label: sv ? "Följare" : "Followers" },
    { platform: "YouTube", value: sv ? "14,5K" : "14.5K", label: sv ? "Prenumeranter" : "Subscribers" },
    { platform: "Instagram", value: sv ? "8 990" : "8,990", label: sv ? "Följare" : "Followers" },
    { platform: "TikTok", value: sv ? "2,8M" : "2.8M", label: copy.audience.likes },
  ];

  const standardServices = copy.services.items.filter((item) => item.id !== "technical");
  const featuredService = copy.services.items.find((item) => item.id === "technical");

  return (
    <div id="top" className="min-h-screen bg-background text-foreground">
      <IndometHeader lang={lang} copy={copy.nav} onChangeLang={handleChangeLang} />

      <main>
        {/* Hero */}
        <section className="relative -mt-16 overflow-hidden border-b border-border/70 pt-16 sm:-mt-[4.5rem] sm:pt-[4.5rem]">
          <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0" />
          <div
            aria-hidden="true"
            className="ambient-glow pointer-events-none absolute -right-40 -top-40 h-[42rem] w-[42rem]"
          />
          <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 sm:pb-24 sm:pt-16 lg:pb-28 lg:pt-20">
            <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-12 xl:gap-16">
              <div className="lg:col-span-6">
                <p className="eyebrow inline-flex items-center gap-2.5 rounded-full border border-border/70 bg-card/80 py-1.5 pl-2.5 pr-3.5 text-muted-foreground shadow-soft backdrop-blur">
                  <span aria-hidden="true" className="relative flex h-1.5 w-1.5">
                    <span className="absolute inset-0 rounded-full bg-primary/40 motion-safe:animate-ping" />
                    <span className="relative h-1.5 w-1.5 rounded-full bg-primary" />
                  </span>
                  {copy.hero.eyebrow}
                </p>
                <h1 className="mt-7 max-w-2xl text-[2.55rem] font-semibold sm:text-[3.5rem] lg:text-[3.6rem] xl:text-[4.15rem]">
                  {copy.hero.headline}
                </h1>
                <p className="mt-6 max-w-xl text-[1.05rem] leading-[1.7] text-muted-foreground sm:text-lg">
                  {copy.hero.pitch}
                </p>
                <div className="mt-9 flex flex-wrap gap-3">
                  <Button asChild size="lg" className="ink-btn group h-12 rounded-[0.625rem] px-6 text-[0.95rem] font-semibold">
                    <a href="#contact">
                      {copy.hero.getInTouch}
                      <ArrowRight className="transition-transform duration-200 motion-safe:group-hover:translate-x-0.5" />
                    </a>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    size="lg"
                    className="h-12 rounded-[0.625rem] border-border bg-card px-6 text-[0.95rem] font-semibold tracking-[-0.01em] shadow-soft hover:border-ink/25 hover:bg-card hover:text-foreground"
                  >
                    <a href="#work">{copy.hero.seeWork}</a>
                  </Button>
                </div>
                <div className="mt-10 flex max-w-xl items-center gap-3.5 border-t border-border/70 pt-6">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border/70 bg-card text-primary shadow-soft">
                    <Code2 aria-hidden="true" className="h-4 w-4" />
                  </span>
                  <p className="text-sm font-medium leading-snug text-muted-foreground">{copy.about.note}</p>
                </div>
              </div>

              {/* Showcase: one cohesive dark frame for website, TV menu and brochure */}
              <div className="relative lg:col-span-6">
                <div className="rounded-[1.25rem] bg-ink p-2 shadow-frame ring-1 ring-ink/10 sm:p-2.5">
                  <div className="flex h-8 items-center gap-1.5 px-2">
                    <span aria-hidden="true" className="h-2 w-2 rounded-full bg-background/20" />
                    <span aria-hidden="true" className="h-2 w-2 rounded-full bg-background/20" />
                    <span aria-hidden="true" className="h-2 w-2 rounded-full bg-background/20" />
                    <span className="mx-auto inline-flex max-w-[60%] items-center gap-1.5 truncate rounded-md bg-background/[0.07] px-3 py-1 text-[0.7rem] font-medium text-background/75">
                      <Lock aria-hidden="true" className="h-3 w-3 shrink-0" />
                      {copy.work.macs.title}
                    </span>
                    <span aria-hidden="true" className="w-[2.6rem]" />
                  </div>
                  <img
                    src={PORTFOLIO_IMAGES.macs.src}
                    srcSet={PORTFOLIO_IMAGES.macs.srcSet}
                    sizes="(min-width: 1280px) 600px, (min-width: 1024px) 46vw, 92vw"
                    alt={copy.work.macs.imgAlt}
                    width={PORTFOLIO_IMAGES.macs.width}
                    height={PORTFOLIO_IMAGES.macs.height}
                    fetchPriority="high"
                    className="mt-1 aspect-[16/10] w-full rounded-[0.8rem] object-cover object-top"
                  />

                  <div className="mt-2 grid grid-cols-2 gap-2 sm:mt-2.5 sm:gap-2.5">
                    {[
                      {
                        image: PORTFOLIO_IMAGES.tvMenus,
                        alt: copy.work.tvMenus.imgAlt,
                        title: copy.work.tvMenus.tag,
                      },
                      {
                        image: PORTFOLIO_IMAGES.brochure,
                        alt: copy.work.brochure.imgAlt,
                        title: copy.work.brochure.tag,
                      },
                    ].map((project) => (
                      <a
                        href="#work"
                        key={project.title}
                        className="group overflow-hidden rounded-[0.8rem] bg-background/[0.04] ring-1 ring-background/10 transition-[box-shadow,background-color] duration-300 hover:bg-background/[0.08] hover:ring-background/25"
                      >
                        <div className="overflow-hidden">
                          <img
                            src={project.image.src}
                            srcSet={project.image.srcSet}
                            sizes="(min-width: 1280px) 290px, (min-width: 1024px) 22vw, 45vw"
                            alt={project.alt}
                            width={project.image.width}
                            height={project.image.height}
                            className="aspect-[16/10] w-full bg-ink object-contain transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
                          />
                        </div>
                        <p className="flex items-center justify-between gap-2 border-t border-background/10 px-3 py-2.5 text-xs font-medium text-background/85 sm:px-3.5 sm:text-[0.8rem]">
                          <span className="truncate">{project.title}</span>
                          <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-background/60 transition-transform duration-200 group-hover:text-background motion-safe:group-hover:translate-x-0.5" />
                        </p>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Audience stats */}
        <section aria-label={copy.audience.heading} className="border-b border-border/70 bg-card">
          <div className="mx-auto max-w-7xl sm:px-6">
            <dl className="grid grid-cols-2 gap-px bg-border/70 lg:grid-cols-4">
              {stats.map((stat, index) => (
                <div key={`${stat.platform}-${index}`} className="flex flex-col bg-card px-5 py-7 sm:px-8 sm:py-9">
                  <dt className="eyebrow text-muted-foreground">{stat.platform}</dt>
                  <dd className="mt-3 font-display text-[2rem] font-semibold leading-none tracking-[-0.035em] tabular-nums sm:text-[2.6rem]">
                    {stat.value}
                  </dd>
                  <dd className="mt-2 text-sm text-muted-foreground">{stat.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="scroll-mt-20 py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid gap-5 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <p className="eyebrow text-primary">{copy.nav.services}</p>
                <h2 className="mt-4 max-w-xl text-4xl font-semibold sm:text-5xl">{copy.services.heading}</h2>
              </div>
              <p className="max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg lg:col-span-5 lg:justify-self-end">
                {copy.services.intro}
              </p>
            </div>

            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {standardServices.map((item) => {
                const Icon = SERVICE_ICONS[item.id];
                return (
                  <a
                    key={item.id}
                    href="#contact"
                    onClick={() => setSelectedService(item.id)}
                    className="group relative flex flex-col rounded-2xl border border-border/70 bg-card p-6 shadow-soft transition-[border-color,box-shadow,transform] duration-300 hover:border-primary/35 hover:shadow-lift motion-safe:hover:-translate-y-0.5 sm:p-7"
                  >
                    <div className="flex items-start justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-border/70 bg-surface-cool text-primary transition-colors duration-300 group-hover:border-primary/20 group-hover:bg-primary/[0.07]">
                        <Icon aria-hidden="true" className="h-5 w-5" />
                      </span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-4 w-4 text-muted-foreground/60 transition-all duration-300 group-hover:text-primary motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
                      />
                    </div>
                    <h3 className="mt-10 text-lg font-semibold sm:text-xl">{item.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                  </a>
                );
              })}

              {featuredService ? (
                <a
                  href="#contact"
                  onClick={() => setSelectedService(featuredService.id)}
                  className="on-ink group relative overflow-hidden rounded-2xl bg-ink p-7 text-background shadow-lift transition-[box-shadow,transform] duration-300 hover:shadow-frame motion-safe:hover:-translate-y-0.5 sm:col-span-2 sm:p-9 lg:col-span-3"
                >
                  <div aria-hidden="true" className="ambient-glow-ink pointer-events-none absolute -right-24 -top-32 h-96 w-96" />
                  <div className="relative flex flex-col gap-7 lg:flex-row lg:items-center lg:gap-10">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-background/15 bg-background/[0.06] text-primary-soft">
                      <Wrench aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <div className="lg:flex-1">
                      <h3 className="text-2xl font-semibold sm:text-[1.75rem]">{featuredService.title}</h3>
                      <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-background/75 sm:text-base">
                        {featuredService.description}
                      </p>
                    </div>
                    <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-background text-ink transition-transform duration-300 motion-safe:group-hover:translate-x-1">
                      <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </span>
                  </div>
                </a>
              ) : null}
            </div>
          </div>
        </section>

        <WorkAndSocials
          work={copy.work}
          socials={copy.socials}
          eyebrows={{ work: copy.nav.work, cartoons: copy.nav.cartoons }}
        />

        {/* About + How it works */}
        <section id="about" className="scroll-mt-20 py-20 sm:py-28">
          <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16">
            <div className="min-w-0 lg:col-span-5 lg:pt-2">
              <p className="eyebrow text-primary">{copy.nav.about}</p>
              <h2 className="mt-4 break-words text-3xl font-semibold sm:text-[2.6rem]">{copy.about.heading}</h2>
              <p className="mt-6 text-base leading-[1.75] text-muted-foreground sm:text-lg">{copy.about.body}</p>
              <p className="mt-8 inline-flex items-center gap-3 rounded-xl border border-border/70 bg-surface-warm px-4 py-3 text-sm font-semibold text-foreground">
                <Code2 aria-hidden="true" className="h-4 w-4 shrink-0 text-primary" />
                {copy.about.note}
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-border/70 bg-card p-6 shadow-soft sm:p-10">
                <h2 className="text-2xl font-semibold sm:text-3xl">{copy.steps.heading}</h2>
                <ol className="mt-9">
                  {copy.steps.items.map((step, index) => {
                    const isLast = index === copy.steps.items.length - 1;
                    return (
                      <li key={step.number} className="relative grid grid-cols-[2.75rem_1fr] gap-5 sm:gap-6">
                        {!isLast ? (
                          <span aria-hidden="true" className="absolute bottom-0 left-[1.375rem] top-11 w-px bg-border" />
                        ) : null}
                        <span className="relative flex h-11 w-11 items-center justify-center rounded-full border border-border bg-background font-display text-sm font-semibold tabular-nums text-primary">
                          {step.number}
                        </span>
                        <div className={isLast ? "pt-2" : "pb-9 pt-2"}>
                          <h3 className="text-lg font-semibold">{step.title}</h3>
                          <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-[0.95rem]">
                            {step.description}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </div>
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

      <footer className="on-ink border-t border-background/10 bg-ink text-background">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 py-12 sm:flex-row sm:items-center sm:px-6">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="flex h-9 w-9 items-center justify-center rounded-[0.6rem] bg-background pb-px font-display text-[0.95rem] font-semibold tracking-[-0.04em] text-ink"
            >
              in
            </span>
            <div>
              <p className="font-display text-lg font-semibold tracking-[-0.025em]">Indomet</p>
              <p className="mt-0.5 text-sm text-background/70">{copy.footer.tagline}</p>
            </div>
          </div>
          <nav aria-label="Social" className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1 rounded text-background/80 transition-colors hover:text-background"
              >
                {link.label}
                <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 text-background/50 transition-all duration-200 group-hover:text-background motion-safe:group-hover:-translate-y-px motion-safe:group-hover:translate-x-px" />
              </a>
            ))}
          </nav>
        </div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-2 border-t border-background/10 py-6 text-xs text-background/65 sm:flex-row">
            <p className="tabular-nums">© {new Date().getFullYear()} {copy.footer.rights}</p>
            <a href="#top" className="rounded transition-colors hover:text-background">indomet.se ↑</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
