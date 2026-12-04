import brochure320 from "@/assets/macs-brochure-320w.webp.asset.json";
import brochure720 from "@/assets/macs-brochure-720w.webp.asset.json";
import brochure1080 from "@/assets/macs-brochure-1080w.webp.asset.json";
import brochure1600 from "@/assets/macs-brochure-1600w.webp.asset.json";
import brochureOrig from "@/assets/macs-brochure.jpg.asset.json";
import tv320 from "@/assets/macs-tv-menu-320w.webp.asset.json";
import tv720 from "@/assets/macs-tv-menu-720w.webp.asset.json";
import tv1080 from "@/assets/macs-tv-menu-1080w.webp.asset.json";
import tv1600 from "@/assets/macs-tv-menu-1600w.webp.asset.json";
import tvOrig from "@/assets/macs-tv-menu-actual.jpg.asset.json";
import website480 from "@/assets/macs-website-480w.webp.asset.json";
import website720 from "@/assets/macs-website-720w.webp.asset.json";
import website1080 from "@/assets/macs-website-1080w.webp.asset.json";
import website1600 from "@/assets/macs-website-1600w.webp.asset.json";
import websiteOrig from "@/assets/macs-website-hd.png.asset.json";

export interface ResponsiveImage {
  src: string;
  srcSet: string;
  width: number;
  height: number;
}

export const PORTFOLIO_IMAGES = {
  macs: {
    src: website1080.url,
    srcSet: `${website480.url} 480w, ${website720.url} 720w, ${website1080.url} 1080w, ${website1600.url} 1600w, ${websiteOrig.url} 2880w`,
    width: 1600,
    height: 1000,
  },
  tvMenus: {
    src: tv1080.url,
    srcSet: `${tv320.url} 320w, ${tv720.url} 720w, ${tv1080.url} 1080w, ${tv1600.url} 1600w, ${tvOrig.url} 1920w`,
    width: 1600,
    height: 900,
  },
  brochure: {
    src: brochure1080.url,
    srcSet: `${brochure320.url} 320w, ${brochure720.url} 720w, ${brochure1080.url} 1080w, ${brochure1600.url} 1600w, ${brochureOrig.url} 3134w`,
    width: 1600,
    height: 1141,
  },
} as const satisfies Record<string, ResponsiveImage>;