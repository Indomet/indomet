import { ArrowUpRight, Film, Instagram, Play, ZoomIn } from "lucide-react";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";

import type { Copy } from "@/lib/i18n";
import { PORTFOLIO_IMAGES } from "@/lib/portfolio-images";

interface WorkAndSocialsProps {
  work: Copy["work"];
  socials: Copy["socials"];
}

const WORK_IMAGE_SIZES = "(min-width: 1280px) 815px, (min-width: 1024px) 64vw, 94vw";

interface Channel {
  name: string;
  handle: string;
  stat?: string;
  href: string;
  desc: string;
  iconBg: string;
  icon: typeof Film;
}

export function WorkAndSocials({ work, socials }: WorkAndSocialsProps) {
  const featuredProjects = [
    {
      key: "macs",
      image: PORTFOLIO_IMAGES.macs,
      href: "https://macsgatukok.se/",
      frameClass: "aspect-[16/10] bg-ink",
      imgClass: "object-cover object-top",
      ...work.macs,
    },
    {
      key: "tv-menus",
      image: PORTFOLIO_IMAGES.tvMenus,
      href: null,
      frameClass: "aspect-video bg-ink",
      imgClass: "object-contain",
      ...work.tvMenus,
    },
    {
      key: "brochure",
      image: PORTFOLIO_IMAGES.brochure,
      href: null,
      frameClass: "aspect-[1600/1141] bg-card",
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
      iconBg: "bg-primary/8 text-primary",
      icon: Film,
    },
    {
      name: "Instagram",
      handle: "@indomet_toons",
      stat: socials.instagramStat,
      href: "https://www.instagram.com/indomet_toons/",
      desc: socials.instagramDesc,
      iconBg: "bg-primary/8 text-primary",
      icon: Instagram,
    },
    {
      name: "YouTube",
      handle: "@indomet",
      stat: socials.youtubeStat,
      href: "https://www.youtube.com/@indomet",
      desc: socials.youtubeDesc,
      iconBg: "bg-primary/8 text-primary",
      icon: Play,
    },
  ];

  return (
    <>
      <Dialog open={Boolean(active)} onOpenChange={open => { if (!open) setActiveKey(null); }}>
        {active ? <DialogContent closeLabel={work.close} className="w-[96vw] max-w-[1600px] gap-3 p-4 sm:p-6">
          <DialogTitle className="pr-8">{active.title}</DialogTitle>
          <DialogDescription>{active.description}</DialogDescription>
          <img src={active.image.src} srcSet={active.image.srcSet} sizes="96vw" alt={active.imgAlt}
            width={active.image.width} height={active.image.height} className="max-h-[72vh] w-full rounded-lg object-contain" />
          <Button variant="outline" className="justify-self-end" onClick={() => setActiveKey(null)}>{work.close}</Button>
        </DialogContent> : null}
      </Dialog>
      <section id="work" className="scroll-mt-20 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-4 lg:grid-cols-2 lg:items-end">
            <h2 className="max-w-xl text-balance text-4xl font-semibold leading-tight sm:text-5xl">
              {work.heading}
            </h2>
            <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg lg:justify-self-end">
              {work.intro}
            </p>
          </div>

          <div className="mt-12 grid gap-6">
            {featuredProjects.map((project) => (
              <article
                key={project.key}
                className="overflow-hidden rounded-xl border border-border bg-card lg:grid lg:grid-cols-[1.35fr_0.65fr]"
              >
                <button type="button" aria-label={`${work.enlarge}: ${project.title}`} onClick={() => setActiveKey(project.key)} className={`group relative block w-full cursor-zoom-in overflow-hidden ${project.frameClass}`}>
                  <img
                    src={project.image.src}
                    srcSet={project.image.srcSet}
                    sizes={WORK_IMAGE_SIZES}
                    alt={project.imgAlt}
                    width={project.image.width}
                    height={project.image.height}
                    loading="lazy"
                    decoding="async"
                    className={`h-full w-full ${project.imgClass}`}
                  />
                  <span className="pointer-events-none absolute bottom-4 right-4 flex items-center gap-2 rounded-lg bg-card/95 px-3 py-2 text-xs font-semibold text-foreground shadow-sm">
                    <ZoomIn className="h-4 w-4" />{work.enlarge}
                  </span>
                </button>
                <div className="flex flex-col justify-center border-t border-border p-6 sm:p-8 lg:border-l lg:border-t-0">
                  <span className="text-xs font-semibold uppercase text-primary">{project.tag}</span>
                  <h3 className="mt-2 text-2xl font-semibold sm:text-3xl">{project.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {project.description}
                  </p>
                  {project.href ? (
                    <div className="mt-7">
                      <a
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ink-btn bg-primary px-5 py-2.5 text-sm text-primary-foreground"
                      >
                        {project.cta}
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    </div>
                  ) : null}
                </div>
              </article>
            ))}
          </div>

          <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-xl border border-border bg-surface-warm px-6 py-5 sm:flex-row sm:items-center">
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase text-muted-foreground">
                {work.chroma.tag}
              </p>
              <p className="mt-1 text-sm text-foreground">
                <span className="font-semibold">{work.chroma.title}</span> — {work.chroma.description}
              </p>
            </div>
            <a
              href="https://play.google.com/store/apps/details?id=com.indomet.colormatch"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-foreground underline decoration-border underline-offset-4 hover:text-primary"
            >
              {work.chroma.cta}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      <section id="cartoons" className="scroll-mt-20 border-y border-border bg-surface-warm py-20 text-foreground sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-4 lg:grid-cols-2 lg:items-end">
            <h2 className="max-w-xl text-balance text-4xl font-semibold leading-tight sm:text-5xl">
              {socials.heading}
            </h2>
            <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg lg:justify-self-end">
              {socials.intro}
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {channels.map((ch) => {
              const Icon = ch.icon;
              return (
                <a
                  key={ch.name}
                  href={ch.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-xl border border-border bg-card p-6 text-card-foreground transition-colors duration-200 hover:border-primary/40 sm:p-8"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`flex h-12 w-12 items-center justify-center rounded-xl ${ch.iconBg}`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                  </div>
                  <div className="mt-8 flex flex-wrap items-end justify-between gap-3">
                    <div>
                      <h3 className="text-3xl font-semibold">{ch.name}</h3>
                      <p className="mt-1 text-sm font-semibold text-primary">{ch.handle}</p>
                    </div>
                    {ch.stat ? (
                      <span className="font-display text-2xl font-semibold text-foreground">
                        {ch.stat}
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{ch.desc}</p>
                  <span className="mt-7 inline-flex items-center gap-1 text-sm font-semibold text-foreground">
                    {socials.visit} {ch.name}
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
