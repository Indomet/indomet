import { ArrowRight, LayoutGrid, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { ToolsDialog } from "@/components/ToolsDialog";
import { Button } from "@/components/ui/button";
import type { Copy, Lang } from "@/lib/i18n";

interface IndometHeaderProps {
  lang: Lang;
  copy: Copy["nav"];
  onChangeLang: (next: Lang) => void;
}

export function IndometHeader({ lang, copy, onChangeLang }: IndometHeaderProps) {
  const [open, setOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const menuRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") { setOpen(false); menuRef.current?.focus(); } };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [open]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#services", label: copy.services },
    { href: "#work", label: copy.work },
    { href: "#cartoons", label: copy.cartoons },
    { href: "#about", label: copy.about },
  ];

  const elevated = scrolled || open;

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
        elevated
          ? "border-border/70 bg-background/80 shadow-[0_8px_24px_-20px_oklch(0.235_0.035_260/0.35)] backdrop-blur-xl backdrop-saturate-150"
          : "border-transparent bg-background/0"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:h-[4.5rem] sm:px-6">
        <a href="#top" aria-label="Indomet" className="group flex items-center gap-2.5 rounded-lg">
          <span
            aria-hidden="true"
            className="flex h-9 w-9 items-center justify-center rounded-[0.6rem] bg-ink pb-px font-display text-[0.95rem] font-semibold tracking-[-0.04em] text-background shadow-[inset_0_1px_0_0_oklch(1_0_0/0.12)] transition-transform duration-300 motion-safe:group-hover:-rotate-3"
          >
            in
          </span>
          <span aria-hidden="true" className="font-display text-[1.15rem] font-semibold tracking-[-0.025em] text-foreground">
            Indomet
          </span>
        </a>

        <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex">
          {links.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-ink/[0.04] hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
          <Button
            variant="ghost"
            type="button"
            onClick={() => setToolsOpen(true)}
            className="h-auto gap-1.5 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-ink/[0.04] hover:text-foreground"
          >
            <LayoutGrid aria-hidden="true" className="h-3.5 w-3.5 opacity-75" />
            {copy.tools}
          </Button>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <div
            role="group"
            aria-label="Language"
            className="inline-flex rounded-lg border border-border/70 bg-surface-cool p-0.5"
          >
            {(["sv", "en"] as const).map((code) => (
              <Button
                key={code}
                variant="ghost"
                type="button"
                onClick={() => onChangeLang(code)}
                aria-pressed={lang === code}
                className={`h-7 min-w-9 rounded-md px-2.5 py-1 text-[0.7rem] font-semibold tracking-wider transition-all ${
                  lang === code
                    ? "bg-card text-foreground shadow-[0_1px_2px_0_oklch(0.235_0.035_260/0.12)] ring-1 ring-border/80 hover:bg-card hover:text-foreground"
                    : "text-muted-foreground hover:bg-transparent hover:text-foreground"
                }`}
              >
                {code.toUpperCase()}
              </Button>
            ))}
          </div>

          <a
            href="#contact"
            className="ink-btn group hidden h-10 bg-primary px-4 text-sm text-primary-foreground sm:inline-flex"
          >
            {copy.cta}
            <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5" />
          </a>

          <Button
            variant="ghost"
            type="button"
            onClick={() => setOpen((v) => !v)}
            ref={menuRef}
            aria-label={copy.menuLabel}
            aria-expanded={open}
            aria-controls={open ? "mobile-navigation" : undefined}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border/80 bg-card text-foreground shadow-[0_1px_2px_0_oklch(0.235_0.035_260/0.08)] hover:bg-surface-cool md:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </Button>
        </div>
      </div>

      {open ? (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-border/70 bg-background/95 px-4 pb-6 pt-2 backdrop-blur-xl md:hidden"
        >
          <div className="flex flex-col">
            {links.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between border-b border-border/70 py-3.5 font-display text-base font-medium tracking-[-0.01em] text-foreground transition-colors hover:text-primary"
              >
                {item.label}
                <ArrowRight aria-hidden="true" className="h-4 w-4 text-muted-foreground" />
              </a>
            ))}
            <Button
              variant="ghost"
              type="button"
              onClick={() => {
                setOpen(false);
                setToolsOpen(true);
              }}
              className="h-auto w-full justify-between rounded-none border-b border-border/70 px-0 py-3.5 font-display text-base font-medium tracking-[-0.01em] text-foreground hover:bg-transparent hover:text-primary"
            >
              <span className="inline-flex items-center gap-2">
                <LayoutGrid aria-hidden="true" className="h-4 w-4 text-muted-foreground" />
                {copy.tools}
              </span>
              <ArrowRight aria-hidden="true" className="h-4 w-4 text-muted-foreground" />
            </Button>
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="ink-btn mt-5 h-11 bg-primary px-5 text-sm text-primary-foreground"
            >
              {copy.cta}
            </a>
          </div>
        </nav>
      ) : null}

      <ToolsDialog open={toolsOpen} onOpenChange={setToolsOpen} lang={lang} />
    </header>
  );
}
