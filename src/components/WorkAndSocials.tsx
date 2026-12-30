import { ArrowUpRight, Film, Gamepad2, Instagram, Play, ZoomIn } from "lucide-react";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";

import type { Copy } from "@/lib/i18n";
import { PORTFOLIO_IMAGES } from "@/lib/portfolio-images";

interface WorkAndSocialsProps {
  work: Copy["work"];
  socials: Copy["socials"];
  /** Optional small labels shown above the section headings. */
  eyebrows?: { work?: string; cartoons?: string };
}

const WORK_IMAGE_SIZES = "(min-width: 1280px) 780px, (min-width: 1024px) 62vw, 92vw";

interface Channel {
  name: string;
  handle: string;
  stat?: string;
  href: string;
  desc: string;
  icon: typeof Film;
}

/** Splits "199,8K följare" into a bold figure and its unit for display. */
function splitStat(stat: string): { value: string; unit: string } {
  const match = /^([\d.,\s]*\d[KkMm]?)\s+(.+)$/.exec(stat);
  return match ? { value: match[1]!, unit: match[2]! } : { value: stat, unit: "" };
}

export function WorkAndSocials({ work, socials, eyebrows }: WorkAndSocialsProps) {
  const featuredProjects = [
    {
      key: "macs",
      image: PORTFOLIO_IMAGES.macs,
      href: "https://macsgatukok.se/",
      frameClass: "aspect-[16/10]",
      imgClass: "object-cover object-top",
      ...work.macs,
    },
    {
      key: "tv-menus",
      image: PORTFOLIO_IMAGES.tvMenus,
      href: null,
      frameClass: "aspect-video",
      imgClass: "object-contain",
      ...work.tvMenus,
    },
    {
      key: "brochure",
      image: PORTFOLIO_IMAGES.brochure,
      href: null,
      frameClass: "aspect-[1600/1131]",
      imgClass: "object-contain",
      ...work.brochure,
    },
  ];

  const [activeKey, setActiveKey] = useState<string | null>(null);
  const active = featuredProjects.find(project => project.key === activeKey);

  const channels: Channel[] = [
    {
      name: "TikTok",
      handle: "@indomet_toons",
      stat: socials.tiktokStat,
      href: "https://www.tiktok.com/@indomet_toons",
      desc: socials.tiktokDesc,
      icon: Film,
    },
    {
      name: "Instagram",
      handle: "@indomet_toons",
      stat: socials.instagramStat,
      href: "https://www.instagram.com/indomet_toons/",
      desc: socials.instagramDesc,
      icon: Instagram,
    },
    {
      name: "YouTube",
      handle: "@indomet",
      stat: socials.youtubeStat,
      href: "https://www.youtube.com/@indomet",
      desc: socials.youtubeDesc,
      icon: Play,
    },
  ];

  const total = String(featuredProjects.length).padStart(2, "0");

  return (
    <>
      <Dialog open={Boolean(active)} onOpenChange={open => { if (!open) setActiveKey(null); }}>
        {active ? (
          <DialogContent
            closeLabel={work.close}
            className="on-ink w-[96vw] max-w-[1600px] gap-0 overflow-hidden border border-background/10 bg-ink p-0 text-background shadow-frame sm:rounded-2xl [&>button:last-child]:right-3.5 [&>button:last-child]:top-3.5 [&>button:last-child]:flex [&>button:last-child]:h-9 [&>button:last-child]:w-9 [&>button:last-child]:items-center [&>button:last-child]:justify-center [&>button:last-child]:rounded-lg [&>button:last-child]:bg-background/10 [&>button:last-child]:text-background [&>button:last-child]:opacity-100 [&>button:last-child]:ring-offset-ink [&>button:last-child]:hover:bg-background/20"
          >
            <div className="border-b border-background/10 px-5 py-4 pr-16 sm:px-6">
              <p className="eyebrow text-primary-soft">{active.tag}</p>
              <DialogTitle className="mt-1.5 text-lg font-semibold tracking-[-0.02em] text-background sm:text-xl">
                {active.title}
              </DialogTitle>
              <DialogDescription className="mt-1.5 max-w-3xl text-sm leading-relaxed text-background/70">
                {active.description}
              </DialogDescription>
            </div>
            <div className="bg-ink p-3 sm:p-5">
              <img
                src={active.image.src}
                srcSet={active.image.srcSet}
                sizes="96vw"
                alt={active.imgAlt}
                width={active.image.width}
                height={active.image.height}
                className="mx-auto max-h-[70vh] w-full rounded-lg object-contain"
              />
            </div>
            <div className="flex justify-end border-t border-background/10 px-5 py-3.5 sm:px-6">
              <Button
                variant="outline"
                onClick={() => setActiveKey(null)}
                className="h-9 rounded-lg border-background/20 bg-transparent px-4 text-sm font-semibold text-background shadow-none hover:bg-background/10 hover:text-background"
              >
                {work.close}
              </Button>
            </div>
          </DialogContent>
        ) : null}
      </Dialog>

      <section id="work" className="scroll-mt-20 border-t border-border/70 bg-card py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-5 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              {eyebrows?.work ? <p className="eyebrow text-primary">{eyebrows.work}</p> : null}
              <h2 className="mt-4 max-w-xl text-4xl font-semibold sm:text-5xl">{work.heading}</h2>
            </div>
            <p className="max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg lg:col-span-5 lg:justify-self-end">
              {work.intro}
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:gap-8">
            {featuredProjects.map((project, index) => {
              const flipped = index % 2 === 1;
              return (
                <article
                  key={project.key}
                  className="overflow-hidden rounded-2xl border border-border/70 bg-card shadow-soft lg:grid lg:grid-cols-12"
                >
                  <button
                    type="button"
                    aria-label={`${work.enlarge}: ${project.title}`}
                    onClick={() => setActiveKey(project.key)}
                    className={`zoom-trigger group relative block w-full cursor-zoom-in bg-ink p-3 sm:p-5 lg:col-span-8 lg:p-7 ${
                      flipped ? "lg:order-2" : ""
                    }`}
                  >
                    <div
                      className={`relative overflow-hidden rounded-lg bg-ink ring-1 ring-background/10 ${project.frameClass}`}
                    >
                      <img
                        src={project.image.src}
                        srcSet={project.image.srcSet}
                        sizes={WORK_IMAGE_SIZES}
                        alt={project.imgAlt}
                        width={project.image.width}
                        height={project.image.height}
                        loading="lazy"
                        decoding="async"
                        className={`h-full w-full transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.015] ${project.imgClass}`}
                      />
                    </div>
                    <span className="zoom-hint pointer-events-none absolute bottom-5 right-5 flex items-center gap-1.5 rounded-full bg-card/95 px-3 py-1.5 text-xs font-semibold text-foreground shadow-lift ring-1 ring-ink/10 backdrop-blur sm:bottom-7 sm:right-7 lg:bottom-9 lg:right-9">
                      <ZoomIn aria-hidden="true" className="h-3.5 w-3.5" />
                      {work.enlarge}
                    </span>
                  </button>

                  <div
                    className={`flex flex-col border-t border-border/70 p-6 sm:p-8 lg:col-span-4 lg:border-t-0 lg:p-9 ${
                      flipped ? "lg:order-1 lg:border-r" : "lg:border-l"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <span className="eyebrow text-primary">{project.tag}</span>
                      <span className="text-xs font-medium tabular-nums text-muted-foreground">
                        {String(index + 1).padStart(2, "0")} / {total}
                      </span>
                    </div>
                    <h3 className="mt-5 text-2xl font-semibold tracking-[-0.025em] sm:text-[1.75rem]">
                      {project.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-[0.95rem]">
                      {project.description}
                    </p>
                    <div className="mt-8 border-t border-border/70 pt-6 lg:mt-auto">
                      {project.href ? (
                        <a
                          href={project.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="ink-btn group/cta h-11 bg-primary px-5 text-sm text-primary-foreground"
                        >
                          {project.cta}
                          <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform duration-200 motion-safe:group-hover/cta:-translate-y-px motion-safe:group-hover/cta:translate-x-px" />
                        </a>
                      ) : (
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => setActiveKey(project.key)}
                          className="h-11 rounded-[0.625rem] border-border bg-card px-5 text-sm font-semibold shadow-none hover:border-ink/25 hover:bg-surface-cool hover:text-foreground"
                        >
                          <ZoomIn aria-hidden="true" />
                          {work.enlarge}
                        </Button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-6 flex flex-col items-start justify-between gap-5 rounded-2xl border border-border/70 bg-surface-cool px-6 py-5 sm:flex-row sm:items-center sm:px-8 sm:py-6">
            <div className="flex min-w-0 items-start gap-4 sm:items-center">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border/70 bg-card text-primary shadow-soft">
                <Gamepad2 aria-hidden="true" className="h-[1.15rem] w-[1.15rem]" />
              </span>
              <div className="min-w-0">
                <p className="eyebrow text-muted-foreground">{work.chroma.tag}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-foreground">
                  <span className="font-semibold">{work.chroma.title}</span>
                  <span className="text-muted-foreground"> — {work.chroma.description}</span>
                </p>
              </div>
            </div>
            <a
              href="https://play.google.com/store/apps/details?id=com.indomet.colormatch"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold text-foreground shadow-soft transition-colors hover:border-ink/25"
            >
              {work.chroma.cta}
              <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform duration-200 motion-safe:group-hover:-translate-y-px motion-safe:group-hover:translate-x-px" />
            </a>
          </div>
        </div>
      </section>

      <section id="cartoons" className="scroll-mt-20 border-y border-border/70 bg-surface-warm py-20 text-foreground sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-5 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              {eyebrows?.cartoons ? <p className="eyebrow text-primary">{eyebrows.cartoons}</p> : null}
              <h2 className="mt-4 max-w-xl text-4xl font-semibold sm:text-5xl">{socials.heading}</h2>
            </div>
            <p className="max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg lg:col-span-5 lg:justify-self-end">
              {socials.intro}
            </p>
          </div>

          <div className="mt-12 grid gap-4 md:grid-cols-3 lg:gap-5">
            {channels.map((ch) => {
              const Icon = ch.icon;
              const stat = ch.stat ? splitStat(ch.stat) : null;
              return (
                <a
                  key={ch.name}
                  href={ch.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col rounded-2xl border border-border/70 bg-card p-6 text-card-foreground shadow-soft transition-[border-color,box-shadow,transform] duration-300 hover:border-ink/20 hover:shadow-lift motion-safe:hover:-translate-y-0.5 sm:p-7"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-border/70 bg-surface-cool text-primary transition-colors duration-300 group-hover:border-primary/20 group-hover:bg-primary/[0.07]">
                        <Icon aria-hidden="true" className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="text-lg font-semibold leading-tight">{ch.name}</h3>
                        <p className="text-sm text-muted-foreground">{ch.handle}</p>
                      </div>
                    </div>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-border/70 text-muted-foreground transition-colors duration-300 group-hover:border-ink group-hover:bg-ink group-hover:text-background">
                      <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform duration-300 motion-safe:group-hover:-translate-y-px motion-safe:group-hover:translate-x-px" />
                    </span>
                  </div>

                  {ch.stat && stat ? (
                    <p className="mt-10">
                      <span className="sr-only">{ch.stat}</span>
                      <span aria-hidden="true" className="flex items-baseline gap-2">
                        <span className="font-display text-[2.6rem] font-semibold leading-none tracking-[-0.04em] tabular-nums">
                          {stat.value}
                        </span>
                        {stat.unit ? <span className="text-sm font-medium text-muted-foreground">{stat.unit}</span> : null}
                      </span>
                    </p>
                  ) : null}

                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{ch.desc}</p>
                  <span className="mt-auto pt-7">
                    <span className="block border-t border-border/70 pt-5 text-sm font-semibold text-foreground underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-current">
                      {socials.visit} {ch.name}
                    </span>
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
