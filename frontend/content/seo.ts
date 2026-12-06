import type { Metadata } from "next";
import { artHref, type Artwork } from "./artwork";
import { site } from "./site";
import { pieceHref, type CollectionWatch } from "./watches";

/* ------------------------------------------------------------------ */
/*  Search engines                                                     */
/*                                                                     */
/*  What Google, Bing and the rest read about this site: page titles,  */
/*  descriptions, the one official address of every page (canonical), */
/*  share cards, and "structured data" that says, in a form machines  */
/*  understand, that Eric Xu is a person — a watch collector and an   */
/*  artist in Barcelona — and that the works here are his.            */
/*                                                                     */
/*  Privacy: only what the site already shows in public — name, city, */
/*  interests, languages and the essay prize. No age, school, grade,  */
/*  address or photo of Eric.                                          */
/* ------------------------------------------------------------------ */

/** The words people search for, in the order they matter. */
export const seo = {
  who: "young watch collector and artist in Barcelona",
  homeTitle: "Eric Xu — Young Watch Collector & Artist in Barcelona",
  homeDescription:
    "Eric Xu is a young watch collector and artist in Barcelona. His personal archive: mechanical watches, vintage watch trading, paintings and drawings.",
  /** Shown under the name on the cover and in the profile card. */
  tagline: { en: "Young watch collector & artist · Barcelona", zh: "年轻的腕表收藏者与艺术创作者 · 巴塞罗那" },
  /**
   * Google Search Console "HTML tag" code — paste only the content="…" part here
   * (e.g. "AbCdEf123…") and publish; leave empty when not needed.
   */
  googleVerification: "mjXCYfstqoBfgf1MbceqgQ4lw10FipPPzRONLxz4HAU",
  /** Bing Webmaster Tools "meta tag" code, same idea. */
  bingVerification: "",
  /** IndexNow key: the file public/<key>.txt must contain exactly this text. */
  indexNowKey: "c4f1e8a2b7d94e6f9a3b5c7d1e2f4a68",
};

const abs = (path: string) => (path.startsWith("http") ? path : `${site.url}${path === "/" ? "/" : path}`);

type PageMetaInput = {
  /** Used with the site template: "<title> — Eric Xu · EXU." */
  title?: string;
  /** Used exactly as written (for the most important pages). */
  absoluteTitle?: string;
  description: string;
  path: string;
  image?: { url: string; width: number; height: number; alt: string };
  type?: "website" | "article" | "profile";
};

/** Title, description, official address and share card for one page. */
export function pageMeta({ title, absoluteTitle, description, path, image, type = "website" }: PageMetaInput): Metadata {
  const shown = absoluteTitle ?? `${title} — ${site.name} · ${site.mark}`;
  const images = image ? [image] : undefined;
  return {
    title: absoluteTitle ? { absolute: absoluteTitle } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: shown,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: "en_GB",
      alternateLocale: ["zh_CN"],
      type,
      ...(images ? { images } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: shown,
      description,
      ...(images ? { images } : {}),
    },
  };
}

export const SITE_NAME = "Eric Xu — EXU. Personal Archive";

/* ------------------------------------------------------------------ */
/*  Structured data (JSON-LD)                                          */
/* ------------------------------------------------------------------ */

export const PERSON_ID = () => `${site.url}/#eric`;
export const WEBSITE_ID = () => `${site.url}/#website`;

/** Eric, as a person. On every page, so every page points back to him. */
export function personLd() {
  return {
    "@type": "Person",
    "@id": PERSON_ID(),
    name: "Eric Xu",
    alternateName: ["EXU.", "Eric Xu (EXU.)"],
    url: abs("/"),
    description: `Eric Xu is a ${seo.who}: he collects and studies mechanical watches, draws and paints, and documents both in his personal archive.`,
    disambiguatingDescription: "Watch collector and artist based in Barcelona, Spain",
    homeLocation: {
      "@type": "Place",
      name: "Barcelona, Spain",
      address: { "@type": "PostalAddress", addressLocality: "Barcelona", addressRegion: "Catalonia", addressCountry: "ES" },
    },
    knowsAbout: [
      "Watch collecting",
      "Mechanical watches",
      "Horology",
      "Vintage watches",
      "Independent watchmaking",
      "Tourbillon",
      "Minute repeater",
      "Painting",
      "Drawing",
      "Watercolour",
      "Ink drawing",
      "Art",
      "Entrepreneurship",
      "History",
      "Debate",
      "Flute",
    ],
    knowsLanguage: ["en", "zh", "es"],
    award: "John Locke Global Essay Prize 2026 — Commendation, Theology",
    mainEntityOfPage: abs("/about"),
  };
}

export function websiteLd() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID(),
    url: abs("/"),
    name: SITE_NAME,
    alternateName: ["Eric Xu", "EXU. — The Personal Archive", "EXU."],
    description: seo.homeDescription,
    inLanguage: ["en", "zh-Hans"],
    author: { "@id": PERSON_ID() },
    publisher: { "@id": PERSON_ID() },
    about: { "@id": PERSON_ID() },
  };
}

/** A page that is about Eric himself (home, about). */
export function profilePageLd(path: string, name: string, description: string) {
  return {
    "@type": "ProfilePage",
    "@id": `${abs(path)}#page`,
    url: abs(path),
    name,
    description,
    isPartOf: { "@id": WEBSITE_ID() },
    inLanguage: "en",
    mainEntity: { "@id": PERSON_ID() },
    about: { "@id": PERSON_ID() },
    dateModified: site.lastUpdated,
  };
}

/** "Home › Collection › Pole Epoch" — the trail Google can show above a result. */
export function breadcrumbLd(trail: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Eric Xu", path: "/" }, ...trail].map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.name,
      item: abs(t.path),
    })),
  };
}

/** A page that lists many things (the collection, the artwork). */
export function collectionPageLd(path: string, name: string, description: string, items: { name: string; path: string; image?: string }[]) {
  return {
    "@type": "CollectionPage",
    "@id": `${abs(path)}#page`,
    url: abs(path),
    name,
    description,
    isPartOf: { "@id": WEBSITE_ID() },
    author: { "@id": PERSON_ID() },
    about: { "@id": PERSON_ID() },
    inLanguage: "en",
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: items.length,
      itemListElement: items.map((it, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: it.name,
        url: abs(it.path),
        ...(it.image ? { image: abs(it.image) } : {}),
      })),
    },
  };
}

/** One painting or drawing, made by Eric. */
export function artworkLd(a: Artwork) {
  const description = (a.concept ?? a.note ?? a.look)?.en;
  const form = a.kind === "colour" ? "Painting" : a.kind === "ink" ? "Drawing (ink)" : a.kind === "pencil" ? "Drawing (pencil)" : undefined;
  return {
    "@type": "VisualArtwork",
    "@id": `${abs(artHref(a.slug))}#work`,
    url: abs(artHref(a.slug)),
    name: a.title,
    alternateName: a.titleZh,
    ...(description ? { description } : {}),
    creator: { "@id": PERSON_ID() },
    author: { "@id": PERSON_ID() },
    ...(a.year ? { dateCreated: a.year } : {}),
    ...(a.medium ? { artMedium: a.medium.en } : {}),
    ...(a.support ? { artworkSurface: a.support.en } : {}),
    ...(form ? { artform: form } : {}),
    ...(a.images?.length ? { image: a.images.map((im) => abs(im.src)) } : {}),
    creativeWorkStatus: a.status === "draft" ? "Draft" : "Published",
    isPartOf: { "@id": `${abs("/artwork")}#page` },
  };
}

/** One watch in the collection: a page about an object Eric owns. */
export function watchPageLd(w: CollectionWatch) {
  const name = `${w.brand} ${w.model.en}`;
  return {
    "@type": "ItemPage",
    "@id": `${abs(pieceHref(w.id))}#page`,
    url: abs(pieceHref(w.id)),
    name: `${name} — from the watch collection of Eric Xu`,
    description: w.note.en,
    isPartOf: { "@id": `${abs("/watches")}#page` },
    author: { "@id": PERSON_ID() },
    inLanguage: "en",
    primaryImageOfPage: { "@type": "ImageObject", url: abs(w.image.src), width: w.image.width, height: w.image.height, caption: w.image.alt },
    about: { "@type": "Thing", name, description: `${w.movement.en}; ${w.case.en}` },
  };
}

/** Wraps any number of the above into one block for the page. */
export function graph(...nodes: object[]) {
  return { "@context": "https://schema.org", "@graph": nodes };
}
