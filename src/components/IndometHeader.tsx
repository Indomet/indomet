import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import type { Copy, Lang } from "@/lib/i18n";

interface IndometHeaderProps {
  lang: Lang;
  copy: Copy["nav"];
  onChangeLang: (next: Lang) => void;
}

export function IndometHeader({ lang, copy, onChangeLang }: IndometHeaderProps) {
  const [open, setOpen] = useState(false);

  const menuRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") { setOpen(false); menuRef.current?.focus(); } };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [open]);

  const links = [
    { href: "#services", label: copy.services },
    { href: "#work", label: copy.work },
    { href: "#cartoons", label: copy.cartoons },
    { href: "#about", label: copy.about },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-ink/5 bg-background/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <a href="#top" className="flex items-center gap-2.5 focus:outline-none">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-ink font-display text-lg font-semibold text-background">
            in
          </span>
          <span className="font-display text-xl font-semibold text-foreground">Indomet</span>
        </a>

        <nav aria-label="Main navigation" className="hidden items-center gap-7 md:flex">
          {links.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <div
            role="group"
            aria-label="Language"
            className="inline-flex rounded-lg border border-border bg-card p-1 text-xs font-semibold"
          >
            <Button
              variant="ghost"
              type="button"
              onClick={() => onChangeLang("en")}
              aria-pressed={lang === "en"}
              className={`h-7 rounded-md px-2.5 py-1 transition-colors ${
                lang === "en"
                  ? "bg-ink text-background hover:bg-ink hover:text-background"
                  : "text-muted-foreground hover:bg-transparent hover:text-foreground"
              }`}
            >
              EN
            </Button>
            <Button
              variant="ghost"
              type="button"
              onClick={() => onChangeLang("sv")}
              aria-pressed={lang === "sv"}
              className={`h-7 rounded-md px-2.5 py-1 transition-colors ${
                lang === "sv"
                  ? "bg-ink text-background hover:bg-ink hover:text-background"
                  : "text-muted-foreground hover:bg-transparent hover:text-foreground"
              }`}
            >
              SV
            </Button>
          </div>

          <a
            href="#contact"
            className="ink-btn hidden bg-primary px-5 py-2.5 text-sm text-primary-foreground sm:inline-flex"
          >
            {copy.cta}
          </a>

          <Button
            variant="ghost"
            type="button"
            onClick={() => setOpen((v) => !v)}
            ref={menuRef}
            aria-label={copy.menuLabel}
            aria-expanded={open}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/10 bg-card text-foreground shadow-sm md:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </Button>
        </div>
      </div>

      {open ? (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-ink/5 bg-background px-4 py-5 md:hidden"
        >
          <div className="flex flex-col gap-4">
            {links.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="font-display text-base font-semibold text-foreground hover:text-primary"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="ink-btn mt-1 self-start bg-primary px-5 py-2.5 text-sm text-primary-foreground"
            >
              {copy.cta}
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
