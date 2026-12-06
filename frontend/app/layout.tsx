import type { Metadata, Viewport } from "next";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import Reveal from "@/components/Reveal";
import { site } from "@/content/site";
import { SITE_NAME, graph, personLd, seo, websiteLd } from "@/content/seo";
import JsonLd from "@/components/JsonLd";
import "./globals.css";
import Interactions from "@/components/Interactions";
import DreamLayer from "@/components/DreamLayer";
import RepeaterReadout from "@/components/RepeaterReadout";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: seo.homeTitle,
    template: `%s — ${site.name} · ${site.mark}`,
  },
  description: seo.homeDescription,
  applicationName: SITE_NAME,
  authors: [{ name: site.name, url: "/about" }],
  creator: site.name,
  publisher: site.name,
  category: "Personal website — watches and art",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  openGraph: {
    title: seo.homeTitle,
    description: seo.homeDescription,
    type: "website",
    siteName: SITE_NAME,
    locale: "en_GB",
    alternateLocale: ["zh_CN"],
  },
  twitter: {
    card: "summary_large_image",
    title: seo.homeTitle,
    description: seo.homeDescription,
  },
  verification: {
    ...(seo.googleVerification ? { google: seo.googleVerification } : {}),
    ...(seo.bingVerification ? { other: { "msvalidate.01": seo.bingVerification } } : {}),
  },
};

export const viewport: Viewport = {
  themeColor: "#54252d",
};

/* Runs before first paint so the page opens in the visitor's saved (or browser) language. */
const LANG_SCRIPT = `try{var l=localStorage.getItem("lang");if(l!=="en"&&l!=="zh"){l=(navigator.language||"").toLowerCase().indexOf("zh")===0?"zh":"en"}var d=document.documentElement;d.setAttribute("data-lang",l);d.setAttribute("lang",l==="zh"?"zh-Hans":"en")}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: LANG_SCRIPT }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400..600;1,6..96,400..500&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Instrument+Serif:ital@0;1&family=Antonio:wght@200..700&family=DM+Mono:ital,wght@0,300;0,400;1,400&family=Pinyon+Script&family=Inter:wght@300;400;500;600&family=Noto+Sans+SC:wght@300;400;500&family=Noto+Serif+SC:wght@400;500&display=swap"
        />
      </head>
      <body>
        <JsonLd data={graph(websiteLd(), personLd())} />
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Nav />
        <main id="main" className="page">
          {children}
        </main>
        <Footer />
        <Reveal />
        <Interactions />
        <DreamLayer />
        <RepeaterReadout />
      </body>
    </html>
  );
}
