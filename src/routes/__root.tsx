import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useLocation,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { COPY, resolveLanguage } from "../lib/i18n";
import { Button } from "../components/ui/button";
import { reportLovableError } from "../lib/lovable-error-reporting";

function useFallbackCopy() {
  const search = useLocation({ select: location => location.searchStr });
  return COPY[resolveLanguage(new URLSearchParams(search).get("lang") ?? undefined)].fallback;
}

function NotFoundComponent() {
  const copy = useFallbackCopy();
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-4">
      <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0" />
      <div className="relative max-w-md text-center">
        <p className="eyebrow text-primary">Indomet</p>
        <h1 className="mt-4 font-display text-8xl font-semibold tabular-nums text-foreground">404</h1>
        <h2 className="mt-5 text-xl font-semibold text-foreground">{copy.notFound}</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {copy.notFoundBody}
        </p>
        <div className="mt-8">
          <Link
            to="/"
            className="ink-btn h-11 bg-primary px-5 text-sm text-primary-foreground"
          >
            {copy.home}
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  const copy = useFallbackCopy();
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md rounded-2xl border border-border/70 bg-card px-8 py-10 text-center shadow-soft">
        <p className="eyebrow text-primary">Indomet</p>
        <h1 className="mt-4 text-2xl font-semibold text-foreground">
          {copy.error}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {copy.errorBody}
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-2.5">
          <Button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="ink-btn h-10 bg-primary px-5 text-sm text-primary-foreground"
          >
            {copy.retry}
          </Button>
          <a
            href="/"
            className="inline-flex h-10 items-center justify-center rounded-[0.625rem] border border-border bg-card px-5 text-sm font-semibold text-foreground transition-colors hover:border-ink/25 hover:bg-surface-cool"
          >
            {copy.home}
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    // Replace these placeholders with the app's name and description when first building the app.
    // Each content route, / included, must still set its own head(). Never add og:image or
    // twitter:image here: every page without its own would inherit the root's preview image.
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Indomet — Webbplatser, design & teknisk hjälp för småföretag" },
      {
        name: "description",
        content:
          "Webbplatser, teknisk hjälp, animerade videor, sociala medier, logotyper och TV-menyer för småföretag — byggt av en mjukvaruutvecklare.",
      },
      { name: "author", content: "Indomet" },
      {
        property: "og:title",
        content: "Indomet — Webbplatser, design & teknisk hjälp för småföretag",
      },
      {
        property: "og:description",
        content:
          "Webbplatser, teknisk hjälp, animerade videor, sociala medier, logotyper och TV-menyer för småföretag.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400..700;1,9..40,400..700&display=swap",
      },
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "icon", href: "/favicon.ico", sizes: "any" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="sv">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
    </QueryClientProvider>
  );
}
