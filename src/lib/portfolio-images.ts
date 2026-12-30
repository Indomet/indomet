export interface ResponsiveImage {
  src: string;
  srcSet: string;
  width: number;
  height: number;
}

const PORTFOLIO_BASE = "/images/portfolio";

export const PORTFOLIO_IMAGES = {
  macs: {
    src: `${PORTFOLIO_BASE}/macs-clean-1080w.webp`,
    srcSet: `${PORTFOLIO_BASE}/macs-clean-480w.webp 480w, ${PORTFOLIO_BASE}/macs-clean-720w.webp 720w, ${PORTFOLIO_BASE}/macs-clean-1080w.webp 1080w, ${PORTFOLIO_BASE}/macs-clean-1600w.webp 1600w, ${PORTFOLIO_BASE}/macs-clean-2880w.webp 2880w`,
    width: 1600,
    height: 1000,
  },
  tvMenus: {
    src: `${PORTFOLIO_BASE}/macs-tv-menu-1080w.webp`,
    srcSet: `${PORTFOLIO_BASE}/macs-tv-menu-320w.webp 320w, ${PORTFOLIO_BASE}/macs-tv-menu-720w.webp 720w, ${PORTFOLIO_BASE}/macs-tv-menu-1080w.webp 1080w, ${PORTFOLIO_BASE}/macs-tv-menu-1600w.webp 1600w, ${PORTFOLIO_BASE}/macs-tv-menu-1920w.webp 1920w`,
    width: 1600,
    height: 900,
  },
  brochure: {
    src: `${PORTFOLIO_BASE}/macs-brochure-1080w.webp`,
    srcSet: `${PORTFOLIO_BASE}/macs-brochure-320w.webp 320w, ${PORTFOLIO_BASE}/macs-brochure-720w.webp 720w, ${PORTFOLIO_BASE}/macs-brochure-1080w.webp 1080w, ${PORTFOLIO_BASE}/macs-brochure-1600w.webp 1600w, ${PORTFOLIO_BASE}/macs-brochure-2400w.webp 2400w`,
    width: 1600,
    height: 1131,
  },
} as const satisfies Record<string, ResponsiveImage>;
