import { ArrowUpRight } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import type { Lang } from "@/lib/i18n";
import { TOOLS_COPY, TOOLS_LIST, type ToolCategory } from "@/lib/tools";

interface ToolsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  lang: Lang;
}

const CATEGORIES: ToolCategory[] = ["sweden", "education", "dev", "apps"];

export function ToolsDialog({ open, onOpenChange, lang }: ToolsDialogProps) {
  const copy = TOOLS_COPY[lang];
  const [filter, setFilter] = useState<"all" | ToolCategory>("all");

  const visible =
    filter === "all" ? TOOLS_LIST : TOOLS_LIST.filter((tool) => tool.category === filter);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        closeLabel={copy.close}
        className="w-[95vw] max-w-2xl gap-0 overflow-hidden rounded-2xl border border-border/80 bg-card p-0 shadow-[0_32px_64px_-24px_oklch(0.235_0.035_260/0.35)]"
      >
        <div className="border-b border-border/70 px-5 pb-4 pt-5 sm:px-6 sm:pt-6">
          <p className="eyebrow text-primary">{copy.eyebrow}</p>
          <DialogTitle className="mt-1.5 pr-8 text-2xl font-semibold tracking-[-0.025em] text-foreground">
            {copy.heading}
          </DialogTitle>
          <DialogDescription className="mt-1.5 max-w-xl text-sm leading-relaxed text-muted-foreground">
            {copy.description}
          </DialogDescription>

          <div
            role="tablist"
            aria-label={copy.eyebrow}
            className="mt-4 flex flex-wrap gap-1.5"
          >
            <Button
              type="button"
              variant="ghost"
              role="tab"
              aria-selected={filter === "all"}
              onClick={() => setFilter("all")}
              className={`h-8 rounded-full px-3 text-xs font-semibold tabular-nums transition-colors ${
                filter === "all"
                  ? "bg-ink text-background hover:bg-ink hover:text-background"
                  : "border border-border/80 bg-background text-muted-foreground hover:bg-surface-cool hover:text-foreground"
              }`}
            >
              {copy.all} ({TOOLS_LIST.length})
            </Button>
            {CATEGORIES.map((category) => {
              const count = TOOLS_LIST.filter((t) => t.category === category).length;
              const active = filter === category;
              return (
                <Button
                  key={category}
                  type="button"
                  variant="ghost"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(category)}
                  className={`h-8 rounded-full px-3 text-xs font-semibold tabular-nums transition-colors ${
                    active
                      ? "bg-ink text-background hover:bg-ink hover:text-background"
                      : "border border-border/80 bg-background text-muted-foreground hover:bg-surface-cool hover:text-foreground"
                  }`}
                >
                  {copy.categories[category]} ({count})
                </Button>
              );
            })}
          </div>
        </div>

        <ul className="max-h-[56vh] divide-y divide-border/70 overflow-y-auto px-2 py-2 sm:px-3">
          {visible.map((tool) => (
            <li key={tool.id}>
              <a
                href={tool.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start justify-between gap-4 rounded-xl px-3 py-3 transition-colors hover:bg-surface-cool sm:px-4"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-display text-sm font-semibold tracking-[-0.01em] text-foreground transition-colors group-hover:text-primary sm:text-[0.95rem]">
                      {tool.title[lang]}
                    </span>
                    <span className="rounded-md border border-border/70 bg-background px-2 py-0.5 text-[0.68rem] font-medium tabular-nums text-muted-foreground">
                      {tool.badge[lang]}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground sm:text-[0.8125rem]">
                    {tool.description[lang]}
                  </p>
                </div>
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border/70 bg-background text-muted-foreground transition-all group-hover:border-ink group-hover:bg-ink group-hover:text-background"
                >
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" />
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/70 bg-surface-warm/60 px-5 py-3.5 sm:px-6">
          <a
            href="https://indomet.github.io/projects/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-primary hover:decoration-primary"
          >
            {copy.fullDirectory}
            <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
          </a>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => onOpenChange(false)}
            className="rounded-lg border-border/80 bg-card px-4 text-xs font-semibold"
          >
            {copy.close}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
