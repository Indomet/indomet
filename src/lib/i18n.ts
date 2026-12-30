import type { ServiceOption } from "./contact";

export type Lang = "en" | "sv";

export const DEFAULT_LANG: Lang = "sv";

export function resolveLanguage(lang?: string): Lang {
  return lang === "en" ? "en" : DEFAULT_LANG;
}

export function languageSearch(lang: Lang): { lang?: Lang } {
  return lang === DEFAULT_LANG ? {} : { lang };
}

export interface Copy {
  seo: { title: string; description: string };
  fallback: { notFound: string; notFoundBody: string; error: string; errorBody: string; retry: string; home: string };
  audience: { heading: string; likes: string };
  nav: {
    services: string;
    work: string;
    cartoons: string;
    about: string;
    tools: string;
    contact: string;
    cta: string;
    menuLabel: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    pitch: string;
    seeWork: string;
    getInTouch: string;
  };
  services: {
    heading: string;
    intro: string;
    items: Array<{
      id: ServiceOption;
      title: string;
      description: string;
      accent: "primary" | "sun" | "mint";
    }>;
  };
  work: {
    heading: string;
    intro: string;
    enlarge: string;
    close: string;
    macs: {
      tag: string;
      title: string;
      description: string;
      cta: string;
      imgAlt: string;
    };
    chroma: {
      tag: string;
      title: string;
      description: string;
      cta: string;
      imgAlt: string;
    };
    tvMenus: {
      tag: string;
      title: string;
      description: string;
      cta: string;
      imgAlt: string;
    };
    brochure: {
      tag: string;
      title: string;
      description: string;
      cta: string;
      imgAlt: string;
    };
  };
  socials: {
    heading: string;
    intro: string;
    visit: string;
    tiktokStat: string;
    tiktokDesc: string;
    youtubeStat: string;
    youtubeDesc: string;
    instagramStat: string;
    instagramDesc: string;
  };
  about: {
    heading: string;
    body: string;
    note: string;
  };
  steps: {
    heading: string;
    items: Array<{ number: string; title: string; description: string }>;
  };
  contact: {
    heading: string;
    intro: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    businessLabel: string;
    businessPlaceholder: string;
    serviceLabel: string;
    serviceOptions: Record<ServiceOption, string>;
    messageLabel: string;
    messagePlaceholder: string;
    submit: string;
    sending: string;
    successTitle: string;
    successBody: string;
    sendAnother: string;
    errorGeneric: string;
    errors: Record<string, string>;
  };
  footer: {
    tagline: string;
    rights: string;
  };
}

export const COPY: Record<Lang, Copy> = {
  en: {
    seo: { title: "Indomet — Websites, design & digital technical solutions", description: "Websites, digital technical solutions, TV menus, brochures, animation and branding for small businesses — direct contact with a software engineer." },
    fallback: { notFound: "Page not found", notFoundBody: "The page you're looking for doesn't exist or has been moved.", error: "This page didn't load", errorBody: "Something went wrong. Please try again or return to the homepage.", retry: "Try again", home: "Go home" },
    audience: { heading: "Creative work with an audience", likes: "TikTok likes" },
    nav: {
      services: "Services",
      work: "Work",
      cartoons: "Cartoons",
      about: "About",
      tools: "Tools",
      contact: "Contact",
      cta: "Get in touch",
      menuLabel: "Toggle menu",
    },
    hero: {
      eyebrow: "For restaurants, cafés & local businesses",
      headline: "Websites, design & technical help that move your business forward.",
      pitch:
        "From modern websites, digital TV menus, and printed brochures to animations and everyday technical challenges — one reliable partner for your business's digital and creative needs.",
      seeWork: "See my work",
      getInTouch: "Get in touch",
    },
    services: {
      heading: "What I can build for you",
      intro: "Creative design and practical technical support, all in one place.",
      items: [
        {
          id: "website",
          title: "Websites for businesses",
          description: "Fast, mobile-friendly websites for restaurants, shops, and local services that turn visitors into customers.",
          accent: "primary",
        },
        {
          id: "cartoon",
          title: "Cartoon & animation videos",
          description: "Eye-catching animated clips and character stories that explain your offer and stop people mid-scroll.",
          accent: "sun",
        },
        {
          id: "social",
          title: "Social media content",
          description: "Short-form videos, posts, and playful visuals tailored for TikTok, Instagram Reels, and YouTube Shorts.",
          accent: "mint",
        },
        {
          id: "branding",
          title: "Logos & branding",
          description: "Memorable logos, colors, and visual identities that look great on signs, packaging, and screens.",
          accent: "sun",
        },
        {
          id: "tv-menu",
          title: "TV menus",
          description: "Bright, easy-to-read digital menu screens for restaurants, cafés, and street-food spots.",
          accent: "primary",
        },
        {
          id: "brochure",
          title: "Brochures & print menus",
          description: "Print-ready folded brochures and takeaway menus designed for restaurants, cafés, and local shops.",
          accent: "mint",
        },
        {
          id: "technical",
          title: "Digital technical solutions",
          description: "Practical help with websites, systems, devices, digital tools, and other technical challenges — explained clearly and solved properly.",
          accent: "sun",
        },
      ],
    },
    work: {
      enlarge: "Enlarge image",
      close: "Close",
      heading: "Featured work",
      intro: "Real projects built, launched, and running out in the wild.",
      macs: {
        tag: "Restaurant website",
        title: "Mac's Gatukök",
        description:
          "A fast, appetizing website built for Mac's Kebab & Gatukök in Majorna, Gothenburg — clear menu, reviews, location, and one-tap calling.",
        cta: "Visit site",
        imgAlt: "Screenshot of the Mac's Gatukök restaurant website",
      },
      chroma: {
        tag: "Side project · Android",
        title: "Chroma Rush: Color Runner",
        description:
          "Alongside client work, I also built and published my own color-reflex arcade game on Google Play.",
        cta: "View on Google Play",
        imgAlt: "Chroma Rush: Color Runner mobile game",
      },
      tvMenus: {
        tag: "Digital TV menus",
        title: "Mac's Gatukök — TV Menus",
        description:
          "Live Full HD and 4K menu screens built for Mac's Gatukök — classic and modern themes, scheduled lunch menus, and pricing synced from the website.",
        cta: "See TV menus",
        imgAlt: "Digital TV menu screen designed for Mac's Gatukök",
      },
      brochure: {
        tag: "Print brochure",
        title: "Mac's Gatukök — Brochure",
        description:
          "Print-ready tri-fold A4 takeaway menu with bleed, CMYK files, and two design styles — synced directly with the restaurant's menu.",
        cta: "See brochure",
        imgAlt: "Tri-fold restaurant brochure designed for Mac's Gatukök",
      },
    },
    socials: {
      heading: "Cartoons & channels",
      intro: "Want to see the animation style? Watch my original cartoons on TikTok, Instagram, and YouTube.",
      visit: "Watch on",
      tiktokStat: "199.8K followers",
      tiktokDesc: "Short animated comedy clips and character skits.",
      youtubeStat: "14.5K subscribers",
      youtubeDesc: "Original Indomet cartoons, animations, and creative videos.",
      instagramStat: "8,990 followers",
      instagramDesc: "Behind-the-scenes animation clips, character art, and short reels.",
    },
    about: {
      heading: "Built by a software engineer with a cartoonist's eye",
      body: "Indomet combines solid software engineering with original visual storytelling. Because I build code for a living, your website or TV menu isn't a fragile template — it's fast, reliable, and easy for your customers to use on any phone.",
      note: "One person, direct communication, no agency layers.",
    },
    steps: {
      heading: "How it works",
      items: [
        {
          number: "01",
          title: "Tell me about your business",
          description: "Share what you run and what you need — a website, TV menu, brochure, animation, branding or a digital technical solution.",
        },
        {
          number: "02",
          title: "I send a clear proposal",
          description: "You get a straightforward plan with scope and next steps before any work starts.",
        },
        {
          number: "03",
          title: "We build & launch",
          description: "I design, build, and refine it with your feedback until it's ready for your customers.",
        },
      ],
    },
    contact: {
      heading: "Let's make something for your business",
      intro: "Send a short message about what you have in mind. No pressure, just a straightforward chat.",
      nameLabel: "Your name",
      namePlaceholder: "Alex Lindqvist",
      emailLabel: "Your email",
      emailPlaceholder: "you@yourbusiness.se",
      businessLabel: "Business name (optional)",
      businessPlaceholder: "e.g. Corner Café",
      serviceLabel: "What are you interested in?",
      serviceOptions: {
        website: "Website for my business",
        cartoon: "Cartoon / animation video",
        social: "Social media content",
        branding: "Logo & branding",
        "tv-menu": "TV menu screens",
        brochure: "Brochure & print menu",
        technical: "Technical help for my business",
        other: "Something else / mix of services",
      },
      messageLabel: "Tell me about your project",
      messagePlaceholder: "What does your business do, and what would you like to create?",
      submit: "Send message",
      sending: "Sending...",
      successTitle: "Thanks! Your message is on its way.",
      successBody: "I've received your inquiry and will reply to your email address.",
      sendAnother: "Send another message",
      errorGeneric: "Could not send right now. Please try again or email tixgo.app@gmail.com directly.",
      errors: {
        name_short: "Please enter at least 2 characters for your name.",
        name_long: "Name must be 100 characters or fewer.",
        email_invalid: "Please enter a valid email address.",
        email_long: "Email must be 255 characters or fewer.",
        business_long: "Business name must be 120 characters or fewer.",
        message_short: "Please write at least 10 characters about what you need.",
        message_long: "Message must be 2,000 characters or fewer.",
      },
    },
    footer: {
      tagline: "Websites, design & digital technical solutions for small businesses.",
      rights: "Indomet. All rights reserved.",
    },
  },
  sv: {
    seo: { title: "Indomet — Webbplatser, design & digitala tekniska lösningar", description: "Webbplatser, digitala tekniska lösningar, TV-menyer, broschyrer, animationer och varumärke för småföretag — direktkontakt med en mjukvaruutvecklare." },
    fallback: { notFound: "Sidan hittades inte", notFoundBody: "Sidan du söker finns inte eller har flyttats.", error: "Sidan kunde inte laddas", errorBody: "Något gick fel. Försök igen eller gå tillbaka till startsidan.", retry: "Försök igen", home: "Till startsidan" },
    audience: { heading: "Kreativt arbete med en publik", likes: "Gilla-markeringar på TikTok" },
    nav: {
      services: "Tjänster",
      work: "Projekt",
      cartoons: "Animationer",
      about: "Om mig",
      tools: "Verktyg",
      contact: "Kontakt",
      cta: "Kontakta mig",
      menuLabel: "Öppna meny",
    },
    hero: {
      eyebrow: "För restauranger, caféer och lokala företag",
      headline: "Webbplatser, design & teknisk hjälp som får ditt företag att växa.",
      pitch:
        "Från moderna hemsidor, digitala TV-menyer och tryckta broschyrer till animationer och vardagliga tekniska utmaningar — en pålitlig partner för företagets digitala och kreativa behov.",
      seeWork: "Se projekt",
      getInTouch: "Kontakta mig",
    },
    services: {
      heading: "Det jag kan bygga åt dig",
      intro: "Kreativ design och praktisk teknisk support — allt på samma ställe.",
      items: [
        {
          id: "website",
          title: "Webbplatser för företag",
          description: "Snabba, mobilanpassade hemsidor för restauranger, butiker och lokala företag som ger fler kunder.",
          accent: "primary",
        },
        {
          id: "cartoon",
          title: "Tecknade videor & animation",
          description: "Roliga animerade klipp och karaktärer som förklarar ditt erbjudande och fångar uppmärksamheten.",
          accent: "sun",
        },
        {
          id: "social",
          title: "Innehåll för sociala medier",
          description: "Korta videor, inlägg och lekfull grafik anpassat för TikTok, Instagram Reels och YouTube Shorts.",
          accent: "mint",
        },
        {
          id: "branding",
          title: "Logotyper & varumärke",
          description: "Tydliga logotyper, färger och visuell stil som fungerar lika bra på skyltar som på skärmar.",
          accent: "sun",
        },
        {
          id: "tv-menu",
          title: "TV-menyer",
          description: "Tydliga och snygga digitala menyskärmar för restauranger, caféer och gatukök.",
          accent: "primary",
        },
        {
          id: "brochure",
          title: "Broschyrer & trycksaker",
          description: "Tryckfärdiga vikta broschyrer och takeaway-menyer för restauranger, caféer och lokala butiker.",
          accent: "mint",
        },
        {
          id: "technical",
          title: "Digitala tekniska lösningar",
          description: "Praktisk hjälp med hemsidor, system, enheter, digitala verktyg och andra tekniska utmaningar — tydligt förklarat och ordentligt löst.",
          accent: "sun",
        },
      ],
    },
    work: {
      enlarge: "Visa större bild",
      close: "Stäng",
      heading: "Utvalda projekt",
      intro: "Riktiga projekt som är byggda, lanserade och används varje dag.",
      macs: {
        tag: "Restauranghemsida",
        title: "Mac's Gatukök",
        description:
          "En snabb och aptitretande hemsida för Mac's Kebab & Gatukök i Majorna, Göteborg — tydlig meny, omdömen, karta och direktuppringning.",
        cta: "Besök sidan",
        imgAlt: "Skärmbild av restauranghemsidan för Mac's Gatukök",
      },
      chroma: {
        tag: "Sidoprojekt · Android",
        title: "Chroma Rush: Color Runner",
        description:
          "Vid sidan av kundprojekt har jag även byggt och publicerat mitt eget arkadspel på Google Play.",
        cta: "Visa på Google Play",
        imgAlt: "Mobilspelet Chroma Rush: Color Runner",
      },
      tvMenus: {
        tag: "Digitala TV-menyer",
        title: "Mac's Gatukök — TV-menyer",
        description:
          "Riktiga Full HD- och 4K-menyskärmar byggda för Mac's Gatukök — klassisk och modern stil, schemalagd lunchmeny och priser synkade med hemsidan.",
        cta: "Se TV-menyer",
        imgAlt: "Digital TV-meny designad för Mac's Gatukök",
      },
      brochure: {
        tag: "Tryckt broschyr",
        title: "Mac's Gatukök — Broschyr",
        description:
          "Tryckfärdig trefalsad A4-broschyr med utfall, CMYK-filer och två designstilar — alltid uppdaterad från restaurangens meny.",
        cta: "Se broschyr",
        imgAlt: "Trefalsad restaurangbroschyr designad för Mac's Gatukök",
      },
    },
    socials: {
      heading: "Animationer & kanaler",
      intro: "Nyfiken på animationsstilen? Kolla in mina egna tecknade videor på TikTok, Instagram och YouTube.",
      visit: "Se på",
      tiktokStat: "199,8K följare",
      tiktokDesc: "Korta animerade komediklipp och karaktärssketcher.",
      youtubeStat: "14,5K prenumeranter",
      youtubeDesc: "Egna tecknade filmer, animationer och kreativa videor.",
      instagramStat: "8 990 följare",
      instagramDesc: "Kulisserna bakom animationerna, karaktärsbilder och korta reels.",
    },
    about: {
      heading: "Byggt av en mjukvaruutvecklare med öga för design",
      body: "Indomet kombinerar gedigen programmering med eget tecknat berättande. Eftersom jag är mjukvaruutvecklare får du ingen tung mall — din hemsida eller TV-meny blir snabb, stabil och enkel för dina kunder i mobilen.",
      note: "Direktkontakt utan byråmellanhänder.",
    },
    steps: {
      heading: "Så går det till",
      items: [
        {
          number: "01",
          title: "Berätta om ditt företag",
          description: "Skriv kort vad du driver och vad du behöver — hemsida, TV-meny, broschyr, animation, varumärke eller en digital teknisk lösning.",
        },
        {
          number: "02",
          title: "Jag tar fram ett förslag",
          description: "Du får ett tydligt upplägg med omfattning och nästa steg innan vi sätter igång.",
        },
        {
          number: "03",
          title: "Vi bygger & lanserar",
          description: "Jag designar, bygger och finslipar utifrån din feedback tills allt är redo för dina kunder.",
        },
      ],
    },
    contact: {
      heading: "Låt oss skapa något för ditt företag",
      intro: "Skicka ett kort meddelande om vad du har i åtanke. Helt förutsättningslöst.",
      nameLabel: "Ditt namn",
      namePlaceholder: "Alex Lindqvist",
      emailLabel: "Din e-post",
      emailPlaceholder: "du@dittforetag.se",
      businessLabel: "Företagsnamn (valfritt)",
      businessPlaceholder: "t.ex. Hörncaféet",
      serviceLabel: "Vad är du intresserad av?",
      serviceOptions: {
        website: "Webbplats för företag",
        cartoon: "Tecknad video / animation",
        social: "Innehåll för sociala medier",
        branding: "Logotyp & varumärke",
        "tv-menu": "TV-menyer",
        brochure: "Broschyr & trycksaker",
        technical: "Teknisk hjälp för mitt företag",
        other: "Annat / flera tjänster",
      },
      messageLabel: "Berätta om ditt projekt",
      messagePlaceholder: "Vad gör ditt företag och vad skulle du vilja ta fram?",
      submit: "Skicka meddelande",
      sending: "Skickar...",
      successTitle: "Tack! Ditt meddelande är skickat.",
      successBody: "Jag har tagit emot din förfrågan och återkommer till din e-postadress.",
      sendAnother: "Skicka ett nytt meddelande",
      errorGeneric: "Det gick inte att skicka just nu. Försök igen eller mejla tixgo.app@gmail.com direkt.",
      errors: {
        name_short: "Ange minst 2 tecken för ditt namn.",
        name_long: "Namnet får vara högst 100 tecken.",
        email_invalid: "Ange en giltig e-postadress.",
        email_long: "E-postadressen får vara högst 255 tecken.",
        business_long: "Företagsnamnet får vara högst 120 tecken.",
        message_short: "Skriv minst 10 tecken om vad du behöver hjälp med.",
        message_long: "Meddelandet får vara högst 2 000 tecken.",
      },
    },
    footer: {
      tagline: "Webbplatser, design & digitala tekniska lösningar för småföretag.",
      rights: "Indomet. Alla rättigheter förbehållna.",
    },
  },
};