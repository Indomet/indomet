import { Menu, X } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import type { Copy, Lang } from "@/lib/i18n";

interface IndometHeaderProps {
  lang: Lang;
  copy: Copy["nav"];
  onChangeLang: (next: Lang) => void;
}

export function IndometHeader({ lang, copy, onChangeLang }: IndometHeaderProps) {
  const [open, setOpen] = useState(false);

  const links = [
    { href: "#services", label: copy.services },
    { href: "#work", label: copy.work },
    { href: "#cartoons", label: copy.cartoons },
    { href: "#about", label: copy.about },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <a href="#top" className="flex items-center gap-2.5 focus:outline-none">
          <span className="flex h-9 w-9 items-center justify-center rounded-md border border-border bg-primary font-display text-lg font-semibold text-primary-foreground">
            in
          </span>
          <span className="font-display text-xl font-semibold  text-foreground">Indomet</span>
        </a>

        <nav aria-label="Main navigation" className="hidden items-center gap-6 md:flex">
          {links.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-foreground/85 transition-colors hover:text-primary"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <div
            role="group"
            aria-label="Language"
            className="inline-flex rounded-md border border-border bg-card p-0.5 text-xs font-bold"
          >
            <Button
              variant="ghost"
              type="button"
              onClick={() => onChangeLang("en")}
              aria-pressed={lang === "en"}
              className={`rounded-md px-2.5 py-1 transition-colors ${
                lang === "en" ? "bg-ink text-card" : "text-foreground/75 hover:text-foreground"
              }`}
            >
              EN
            </Button>
            <Button
              variant="ghost"
              type="button"
              onClick={() => onChangeLang("sv")}
              aria-pressed={lang === "sv"}
              className={`rounded-md px-2.5 py-1 transition-colors ${
                lang === "sv" ? "bg-ink text-card" : "text-foreground/75 hover:text-foreground"
              }`}
            >
              SV
            </Button>
          </div>

          <a
            href="#contact"
            className="ink-btn hidden bg-primary px-4 py-2 text-sm text-primary-foreground sm:inline-flex"
          >
            {copy.cta}
          </a>

          <Button
            variant="ghost"
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={copy.menuLabel}
            aria-expanded={open}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-card text-foreground md:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </Button>
        </div>
      </div>

      {open ? (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-border bg-background px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-3">
            {links.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="font-display text-base font-bold text-foreground hover:text-primary"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="ink-btn mt-1 bg-primary px-4 py-2.5 text-sm text-primary-foreground"
            >
              {copy.cta}
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
