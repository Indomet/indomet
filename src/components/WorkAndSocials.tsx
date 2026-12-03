import { ArrowUpRight, Film, Play } from "lucide-react";

import brochureAsset from "@/assets/macs-brochure.jpg.asset.json";
import macsGatukokImg from "@/assets/macs-gatukok.png";
import tvMenuAsset from "@/assets/macs-tv-menu.jpg.asset.json";
import type { Copy } from "@/lib/i18n";

interface WorkAndSocialsProps {
  work: Copy["work"];
  socials: Copy["socials"];
}

export function WorkAndSocials({ work, socials }: WorkAndSocialsProps) {
  const featuredProjects = [
    {
      key: "macs",
      image: macsGatukokImg,
      href: "https://macsgatukok.se/",
      imgClass: "object-cover object-top",
      bg: "bg-ink",
      ...work.macs,
    },
    {
      key: "tv-menus",
      image: tvMenuAsset.url,
      href: null,
      imgClass: "object-cover object-center",
      bg: "bg-ink",
      ...work.tvMenus,
    },
    {
      key: "brochure",
      image: brochureAsset.url,
      href: null,
      imgClass: "object-cover object-top",
      bg: "bg-surface-warm",
      ...work.brochure,
    },
  ];

  const channels = [
    {
      name: "TikTok",
      handle: "@indomet_toons",
      stat: socials.tiktokStat,
      href: "https://www.tiktok.com/@indomet_toons",
      desc: socials.tiktokDesc,
      bg: "bg-mint/25",
      iconBg: "bg-mint",
      icon: Film,
    },
    {
      name: "YouTube",
      handle: "@indomet",
      stat: socials.youtubeStat,
      href: "https://www.youtube.com/@indomet",
      desc: socials.youtubeDesc,
      bg: "bg-primary/10",
      iconBg: "bg-primary text-primary-foreground",
      icon: Play,
    },
  ];

  return (
    <>
      <section id="work" className="scroll-mt-20 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold  sm:text-4xl">{work.heading}</h2>
            <p className="mt-3 text-base text-muted-foreground sm:text-lg">{work.intro}</p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {featuredProjects.map((project) => (
              <article key={project.key} className="ink-card ink-card-hover flex flex-col overflow-hidden">
                <div className={`aspect-[16/10] w-full overflow-hidden border-b border-border ${project.bg}`}>
                  <img
                    src={project.image}
                    alt={project.imgAlt}
                    className={`h-full w-full ${project.imgClass}`}
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="text-xs font-bold uppercase text-primary">{project.tag}</span>
                  <h3 className="mt-1.5 text-2xl font-semibold">{project.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>
                  {project.href ? (
                    <div className="mt-5">
                      <a
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ink-btn bg-primary px-4 py-2 text-sm text-primary-foreground"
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

          <div className="mt-8 flex flex-col items-start justify-between gap-3 rounded-lg border border-border bg-surface-warm/60 px-5 py-4 sm:flex-row sm:items-center">
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase text-muted-foreground">
                {work.chroma.tag}
              </p>
              <p className="mt-0.5 text-sm text-foreground">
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

      <section
        id="cartoons"
        className="scroll-mt-20 border-y border-border bg-surface-warm py-16 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold  sm:text-4xl">{socials.heading}</h2>
            <p className="mt-3 text-base text-muted-foreground sm:text-lg">{socials.intro}</p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {channels.map((ch) => {
              const Icon = ch.icon;
              return (
                <a
                  key={ch.name}
                  href={ch.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`ink-card ink-card-hover flex flex-col justify-between p-6 ${ch.bg}`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`flex h-11 w-11 items-center justify-center rounded-md border border-border ${ch.iconBg}`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <ArrowUpRight className="h-5 w-5 text-foreground" />
                    </div>
                    <div className="mt-5 flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-2xl font-semibold">{ch.name}</h3>
                      <span className="font-display text-sm font-bold text-foreground">
                        {ch.stat}
                      </span>
                    </div>
                    <p className="font-display text-sm font-bold text-primary">{ch.handle}</p>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{ch.desc}</p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1 font-display text-sm font-bold text-foreground">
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
