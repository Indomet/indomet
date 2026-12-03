import { ArrowUpRight, Film, Play } from "lucide-react";

import brochureAsset from "@/assets/macs-brochure.jpg.asset.json";
import macsWebsiteAsset from "@/assets/macs-website-hd.png.asset.json";
import tvMenuAsset from "@/assets/macs-tv-menu-hd.png.asset.json";
import type { Copy } from "@/lib/i18n";

interface WorkAndSocialsProps {
  work: Copy["work"];
  socials: Copy["socials"];
}

export function WorkAndSocials({ work, socials }: WorkAndSocialsProps) {
  const featuredProjects = [
    {
      key: "macs",
      image: macsWebsiteAsset.url,
      width: 2880,
      height: 1800,
      href: "https://macsgatukok.se/",
      imgClass: "object-cover object-top",
      featured: true,
      ...work.macs,
    },
    {
      key: "tv-menus",
      image: tvMenuAsset.url,
      width: 3840,
      height: 2160,
      href: null,
      imgClass: "object-cover object-center",
      featured: false,
      ...work.tvMenus,
    },
    {
      key: "brochure",
      image: brochureAsset.url,
      width: 3134,
      height: 2234,
      href: null,
      imgClass: "object-cover object-center",
      featured: false,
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
      iconBg: "bg-mint text-foreground",
      icon: Film,
    },
    {
      name: "YouTube",
      handle: "@indomet",
      stat: socials.youtubeStat,
      href: "https://www.youtube.com/@indomet",
      desc: socials.youtubeDesc,
      iconBg: "bg-primary text-primary-foreground",
      icon: Play,
    },
  ];

  return (
    <>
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

          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            {featuredProjects.map((project) => (
              <article
                key={project.key}
                className={`group overflow-hidden rounded-[1.5rem] border border-ink/10 bg-card shadow-xl shadow-ink/5 ${
                  project.featured ? "lg:col-span-2 lg:grid lg:grid-cols-[1.3fr_0.7fr]" : ""
                }`}
              >
                <div
                  className={`overflow-hidden bg-secondary ${
                    project.featured ? "aspect-[16/10] lg:aspect-auto lg:min-h-[22rem]" : "aspect-[16/10]"
                  }`}
                >
                  <img
                    src={project.image}
                    alt={project.imgAlt}
                    width={project.width}
                    height={project.height}
                    loading="lazy"
                    decoding="async"
                    className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.02] ${project.imgClass}`}
                  />
                </div>
                <div className="flex flex-col p-6 sm:p-8">
                  <span className="text-xs font-semibold uppercase text-primary">{project.tag}</span>
                  <h3 className="mt-2 text-2xl font-semibold sm:text-3xl">{project.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground sm:text-base">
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

          <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-ink/10 bg-surface-warm px-6 py-5 sm:flex-row sm:items-center">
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

      <section id="cartoons" className="scroll-mt-20 bg-ink py-20 text-background sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-4 lg:grid-cols-2 lg:items-end">
            <h2 className="max-w-xl text-balance text-4xl font-semibold leading-tight sm:text-5xl">
              {socials.heading}
            </h2>
            <p className="max-w-xl text-base leading-relaxed text-background/65 sm:text-lg lg:justify-self-end">
              {socials.intro}
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {channels.map((ch) => {
              const Icon = ch.icon;
              return (
                <a
                  key={ch.name}
                  href={ch.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-[1.5rem] border border-background/10 bg-card p-6 text-card-foreground transition-transform duration-200 hover:-translate-y-1 sm:p-8"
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
                    <span className="font-display text-2xl font-semibold text-foreground">
                      {ch.stat}
                    </span>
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
