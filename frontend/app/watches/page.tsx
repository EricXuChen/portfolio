import type { Metadata } from "next";
import { breadcrumbLd, collectionPageLd, graph, pageMeta } from "@/content/seo";
import JsonLd from "@/components/JsonLd";
import Image from "next/image";
import Link from "next/link";
import ViewSwitch from "@/components/ViewSwitch";
import { T } from "@/components/T";
import { blurFor } from "@/content/placeholders";
import { publicOnly } from "@/content/types";
import { collection, collectionIntro, pieceHref } from "@/content/watches";
import PageMast from "@/components/PageMast";
import Scene from "@/components/Scene";
import { PAGE_SCENES } from "@/content/scenes";
import Interlude from "@/components/Interlude";
import { ERAS, eraHref } from "@/content/pages";
import DreamRoom from "@/components/DreamRoom";
import { REPEATER_HREF } from "@/content/repeater";

export const metadata: Metadata = pageMeta({
  absoluteTitle: "Watch Collection — Eric Xu, Young Watch Collector in Barcelona",
  description:
    "The watch collection of Eric Xu, a young collector in Barcelona — an independent tourbillon, a Tudor in silver, a Cuervo y Sobrinos Prominente, a Raketa calendar, vintage Swiss pieces and a Danish pocket watch.",
  path: "/watches",
});

export default function CollectionPage() {
  const watches = publicOnly(collection);

  return (
    <>
      <JsonLd
        data={graph(
          collectionPageLd(
            "/watches",
            "The watch collection of Eric Xu",
            "The mechanical watches owned and worn by Eric Xu, a young watch collector in Barcelona.",
            watches.map((w) => ({ name: `${w.brand} ${w.model.en}`, path: pieceHref(w.id), image: w.image.src })),
          ),
          breadcrumbLd([{ name: "Watch collection", path: "/watches" }]),
        )}
      />
      <PageMast
        word="OBJECTS."
        scene={PAGE_SCENES.watches.mast}
        layout="split"
        metal
        num="II"
        kicker={{ en: "Horology", zh: "制表" }}
        title={collectionIntro.title}
        lede={collectionIntro.lede}
        voice="bodoni"
        stamp={{ top: "EXU · THE COLLECTION", bottom: `${String(watches.length).padStart(2, "0")} PIECES · MMXXVI`, mid: "W." }}
      >
        <p className="count-line mast-count">
          <span className="count-num">{String(watches.length).padStart(2, "0")}</span>
          <T v={{ en: "pieces in the archive", zh: "件收藏" }} />
        </p>
      </PageMast>

      <nav className="wrap era-strip" aria-label="By era">
        <span className="mono-note">
          <T v={{ en: "By era", zh: "按年代" }} />
        </span>
        {ERAS.map((e) => (
          <Link key={e.slug} href={eraHref(e.slug)} className="era-strip-link">
            <T v={e.title} />
          </Link>
        ))}
        <Link href={REPEATER_HREF} className="era-strip-link era-strip-repeater">
          ♪ <T v={{ en: "Listen: the minute repeater", zh: "听：三问" }} />
        </Link>
      </nav>

      <section className="wrap section exhibit has-scene" aria-label="Watches">
        <Scene use={PAGE_SCENES.watches.exhibit} />
        <ViewSwitch>
          {/* Gallery */}
          <div className="collection-grid">
            {watches.map((w, i) => (
              <article key={w.id} id={w.id} className="piece case">
                <Link href={pieceHref(w.id)} className="piece-link" aria-label={`${w.id} · ${w.brand} ${w.model.en}`}>
                  <span className="velvet">
                    <span className="img-frame ratio-45">
                      <Image
                        src={w.image.src}
                        width={w.image.width}
                        height={w.image.height}
                        alt={w.image.alt}
                        priority={i < 2}
                        sizes="(max-width: 960px) 100vw, 50vw"
                        placeholder={blurFor(w.image.src) ? "blur" : "empty"}
                        blurDataURL={blurFor(w.image.src)}
                      />
                      <span className="frame-label" aria-hidden="true">
                        <T v={{ en: "View the record", zh: "查看档案" }} /> →
                      </span>
                    </span>
                  </span>
                </Link>
                <div className="piece-text">
                  <p className="piece-meta">
                    <span className="archive-id">{w.id}</span>
                    <span className="piece-era">
                      <T v={w.era} />
                    </span>
                  </p>
                  <h2 className="piece-brand">
                    <Link href={pieceHref(w.id)}>{w.brand}</Link>
                  </h2>
                  <p className="piece-model">
                    <T v={w.model} />
                  </p>
                  <dl className="piece-facts">
                    <div>
                      <dt>Ref.</dt>
                      <dd>{w.reference || <span className="muted">—</span>}</dd>
                    </div>
                    <div>
                      <dt>
                        <T v={{ en: "Movement", zh: "机芯" }} />
                      </dt>
                      <dd>
                        <T v={w.movement} />
                      </dd>
                    </div>
                    <div>
                      <dt>
                        <T v={{ en: "Case", zh: "表壳" }} />
                      </dt>
                      <dd>
                        <T v={w.case} />
                      </dd>
                    </div>
                  </dl>
                  <p className="piece-note">
                    <T v={w.note} />
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Index */}
          <div className="collection-index">
            <div className="ix-head" aria-hidden="true">
              <span>No.</span>
              <span />
              <span>
                <T v={{ en: "Watch", zh: "腕表" }} />
              </span>
              <span>Ref.</span>
              <span>
                <T v={{ en: "Era", zh: "年代" }} />
              </span>
              <span>
                <T v={{ en: "Movement", zh: "机芯" }} />
              </span>
              <span />
            </div>
            <ol>
              {watches.map((w) => (
                <li key={w.id}>
                  <Link href={pieceHref(w.id)} className="ix-row">
                    <span className="ix-id archive-id">{w.id}</span>
                    <span className="ix-thumb">
                      <Image
                        src={w.image.src}
                        width={w.image.width}
                        height={w.image.height}
                        alt=""
                        sizes="64px"
                        placeholder={blurFor(w.image.src) ? "blur" : "empty"}
                        blurDataURL={blurFor(w.image.src)}
                      />
                    </span>
                    <span className="ix-watch">
                      <span className="ix-brand">{w.brand}</span>
                      <span className="ix-model">
                        <T v={w.model} />
                      </span>
                    </span>
                    <span className="ix-ref">{w.reference || <span className="muted">—</span>}</span>
                    <span className="ix-era">
                      <T v={w.era} />
                    </span>
                    <span className="ix-movement">
                      <T v={w.movement} />
                    </span>
                    <span className="ix-arrow" aria-hidden="true">
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </ViewSwitch>

        <p className="fine-print centered">
          <T v={collectionIntro.footnote} />
        </p>
      </section>

      <DreamRoom id="stairs" />

      <Interlude align="left" />

      <nav className="wrap next-link" aria-label="Next section">
        <Link href="/experiences" className="text-link">
          <span className="nav-num">03</span> <T v={{ en: "Continue to Life Experiences", zh: "继续：人生经历" }} /> →
        </Link>
      </nav>
    </>
  );
}
