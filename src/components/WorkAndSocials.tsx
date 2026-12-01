import { ArrowUpRight, Film, Instagram, Play, Tv } from "lucide-react";

import chromaRushImg from "@/assets/chroma-rush.png";
import macsGatukokImg from "@/assets/macs-gatukok.png";
import tvMenuImg from "@/assets/tv-menu-showcase.png";
import type { ServiceOption } from "@/lib/contact";
import type { Copy } from "@/lib/i18n";

interface WorkAndSocialsProps {
  work: Copy["work"];
  socials: Copy["socials"];
  onSelectService: (service: ServiceOption) => void;
}

export function WorkAndSocials({ work, socials, onSelectService }: WorkAndSocialsProps) {
  const channels = [
    {
      name: "TikTok",
      handle: "@indomet_toons",
      href: "https://www.tiktok.com/@indomet_toons",
      desc: socials.tiktokDesc,
      bg: "bg-mint/25",
      iconBg: "bg-mint",
      icon: Film,
    },
    {
      name: "YouTube",
      handle: "@indomet",
      href: "https://www.youtube.com/@indomet",
      desc: socials.youtubeDesc,
      bg: "bg-primary/15",
      iconBg: "bg-primary text-primary-foreground",
      icon: Play,
    },
    {
      name: "Instagram",
      handle: "@indomet_toons",
      href: "https://www.instagram.com/indomet_toons",
      desc: socials.instagramDesc,
      bg: "bg-sun/35",
      iconBg: "bg-sun",
      icon: Instagram,
    },
  ];

  return (
    <>
      <section id="work" className="scroll-mt-20 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
              {work.heading}
            </h2>
            <p className="mt-3 text-base text-muted-foreground sm:text-lg">{work.intro}</p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            <article className="ink-card ink-card-hover flex flex-col overflow-hidden">
              <div className="aspect-[16/10] w-full overflow-hidden border-b-2 border-ink bg-ink">
                <img
                  src={macsGatukokImg}
                  alt={work.macs.imgAlt}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <span className="text-xs font-bold uppercase tracking-wider text-primary">
                  {work.macs.tag}
                </span>
                <h3 className="mt-1.5 text-2xl font-extrabold">{work.macs.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {work.macs.description}
                </p>
                <div className="mt-5">
                  <a
                    href="https://macsgatukok.se/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ink-btn bg-primary px-4 py-2 text-sm text-primary-foreground"
                  >
                    {work.macs.cta}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </article>

            <article className="ink-card ink-card-hover flex flex-col overflow-hidden">
              <div className="aspect-[16/10] w-full overflow-hidden border-b-2 border-ink bg-ink">
                <img
                  src={chromaRushImg}
                  alt={work.chroma.imgAlt}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <span className="text-xs font-bold uppercase tracking-wider text-primary">
                  {work.chroma.tag}
                </span>
                <h3 className="mt-1.5 text-2xl font-extrabold">{work.chroma.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {work.chroma.description}
                </p>
                <div className="mt-5">
                  <a
                    href="https://play.google.com/store/apps/details?id=com.indomet.colormatch"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ink-btn bg-sun px-4 py-2 text-sm text-foreground"
                  >
                    {work.chroma.cta}
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </article>

            <article className="ink-card ink-card-hover flex flex-col overflow-hidden">
              <div className="aspect-[16/10] w-full overflow-hidden border-b-2 border-ink bg-surface-warm">
                <img
                  src={tvMenuImg}
                  alt={work.tvMenus.imgAlt}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <span className="text-xs font-bold uppercase tracking-wider text-primary">
                  {work.tvMenus.tag}
                </span>
                <h3 className="mt-1.5 text-2xl font-extrabold">{work.tvMenus.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {work.tvMenus.description}
                </p>
                <div className="mt-5">
                  <a
                    href="#contact"
                    onClick={() => onSelectService("tv-menu")}
                    className="ink-btn bg-mint px-4 py-2 text-sm text-foreground"
                  >
                    <Tv className="h-4 w-4" />
                    {work.tvMenus.cta}
                  </a>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section
        id="cartoons"
        className="scroll-mt-20 border-y-2 border-ink bg-surface-warm py-16 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
              {socials.heading}
            </h2>
            <p className="mt-3 text-base text-muted-foreground sm:text-lg">{socials.intro}</p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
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
                        className={`flex h-11 w-11 items-center justify-center rounded-xl border-2 border-ink ${ch.iconBg}`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <ArrowUpRight className="h-5 w-5 text-foreground" />
                    </div>
                    <h3 className="mt-5 text-2xl font-extrabold">{ch.name}</h3>
                    <p className="font-display text-sm font-bold text-primary">{ch.handle}</p>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {ch.desc}
                    </p>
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