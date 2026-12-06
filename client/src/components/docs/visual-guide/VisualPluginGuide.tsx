import { useEffect, useMemo, useState, type ReactNode } from "react";
import { Link } from "wouter";
import { ArrowDownToLine, ArrowLeft, ExternalLink, Maximize2, ShieldCheck, X } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { PluginChangelog } from "@/components/PluginChangelog";
import { usePluginManifestState } from "@/hooks/usePluginVersions";
import { resolveSafeReleaseDownload } from "@/lib/releaseDownloadSafety";
import { formatPluginAcquisitionPrice } from "@shared/pluginCommercialPricing";
import "./visual-guide.css";

/**
 * Shared, data-driven visual help page for LMS Labs plugins.
 *
 * Every guide is real screenshots from a live Moodle site with numbered callouts
 * (positions are measured from the page when the screenshot is taken), step-by-step
 * instructions, reference tables and FAQ. Each plugin only supplies a VisualGuideData
 * object and its images under /docs-assets/<slug>/.
 */

export type GuideCallout = { label: string; left: string; top: string; width: string; height: string };
export type GuideFigure = {
  file: string;
  title: string;
  caption: string;
  alt: string;
  width: number;
  height: number;
  callouts?: GuideCallout[];
};
export type GuideStep = { title: string; body: ReactNode };
export type GuideSection = {
  id: string;
  nav: string;
  eyebrow: string;
  title: string;
  intro?: ReactNode;
  steps?: GuideStep[];
  figures?: string[];
  pair?: boolean;
  cards?: { title: string; body: ReactNode }[];
  table?: { head: string[]; rows: ReactNode[][] };
  note?: ReactNode;
  tip?: ReactNode;
};
export type VisualGuideData = {
  pluginId: string;
  slug: string;
  component: string;
  name: string;
  kind: string;
  heroTitle: ReactNode;
  lede: string;
  facts: string[];
  heroFigure: string;
  figures: Record<string, GuideFigure>;
  sections: GuideSection[];
  faq: { q: string; a: ReactNode }[];
  compatibility: string;
  releaseNote: string;
  demoNote?: string;
  marketplace?: { shortDescription: string; descriptionHtml: string; screenshots: string[] };
};

const assetUrl = (slug: string, file: string) => `/docs-assets/${slug}/${file}`;

function safePrice(pluginId: string) {
  try {
    return formatPluginAcquisitionPrice(pluginId);
  } catch {
    return "See pricing";
  }
}

function Shot({ slug, figure, onOpen, compact }: { slug: string; figure: GuideFigure; onOpen: (f: GuideFigure) => void; compact?: boolean }) {
  return (
    <figure className={`vg-figure${compact ? " vg-compact" : ""}`}>
      <div className="vg-frame">
        <div className="vg-windowbar" aria-hidden="true"><i /><i /><i /><span>{figure.title}</span></div>
        <button type="button" className="vg-shot" onClick={() => onOpen(figure)} aria-label={`Enlarge screenshot: ${figure.title}`}>
          <img src={assetUrl(slug, figure.file)} alt={figure.alt} width={figure.width} height={figure.height} loading="lazy" />
          {figure.callouts?.map((c, i) => (
            <span key={i} aria-hidden="true" className="vg-ring" style={{ left: c.left, top: c.top, width: c.width, height: c.height }}>
              <b>{i + 1}</b>
            </span>
          ))}
          <span className="vg-zoom" aria-hidden="true"><Maximize2 size={14} /> Enlarge</span>
        </button>
      </div>
      <figcaption>{figure.caption}</figcaption>
      {figure.callouts && figure.callouts.length > 0 && (
        <ol className="vg-legend">
          {figure.callouts.map((c, i) => <li key={i}><b>{i + 1}</b><span>{c.label}</span></li>)}
        </ol>
      )}
    </figure>
  );
}

/** Marketplace copy and screenshots for a guide, for the page's own <MarketplaceTab>. */
export function guideMarketplaceOverrides(data: VisualGuideData) {
  const mk = data.marketplace;
  if (!mk) return {};
  return {
    [data.pluginId]: {
      shortDescription: mk.shortDescription,
      descriptionHtml: mk.descriptionHtml,
      screenshots: mk.screenshots.map((k) => {
        const f = data.figures[k];
        const url = assetUrl(data.slug, f.file);
        return { url, caption: f.title, downloadUrl: url };
      }),
    },
  };
}

/**
 * The page passes its own <MarketplaceTab> so each docs route binds its plugin ID
 * directly (scripts/check-docs-shell.ts reads the page file for this).
 */
export function VisualPluginGuide({ data, marketplaceTab }: { data: VisualGuideData; marketplaceTab?: ReactNode }) {
  const [lightbox, setLightbox] = useState<GuideFigure | null>(null);
  const [active, setActive] = useState(data.sections[0]?.id ?? "");
  const manifest = usePluginManifestState();
  const release = manifest.releases[data.pluginId];
  const decision = resolveSafeReleaseDownload(data.pluginId, release, manifest.status, "verification-flow");
  const price = safePrice(data.pluginId);
  const hero = data.figures[data.heroFigure];
  const nav = useMemo(() => [...data.sections.map((s) => [s.id, s.nav]), ["faq", "FAQ"]], [data.sections]);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setLightbox(null); };
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.documentElement.style.overflow = ""; };
  }, [lightbox]);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver((entries) => {
      const top = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
      if (top?.target instanceof HTMLElement) setActive(top.target.id);
    }, { rootMargin: "-10% 0px -75% 0px" });
    document.querySelectorAll(".vg-section").forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const open = (f: GuideFigure) => setLightbox(f);

  const guide = (
    <div className="vg-guide">
      <header className="vg-hero">
        <div className="vg-hero-copy">
          <img className="vg-logo" src="/docs-assets/visual-guide/lmslabs.png" alt="LMS Labs by LMS Hosting Services" />
          <p className="vg-eyebrow">{data.kind} · Visual guide</p>
          <h1>{data.heroTitle}</h1>
          <p className="vg-lede">{data.lede}</p>
          <div className="vg-facts">
            {data.facts.map((f) => <span key={f}>{f}</span>)}
            <strong>{price}</strong>
          </div>
          <div className="vg-actions">
            {decision.safe && decision.url
              ? <a className="vg-primary" href={decision.url}><ArrowDownToLine size={16} /> Download{release?.version ? ` v${release.version}` : ""}</a>
              : <span className="vg-pending">Download appears once the current release has passed verification.</span>}
            <a href={`#${data.sections[0]?.id ?? "faq"}`}>Start the guide</a>
          </div>
        </div>
        {hero && (
          <button type="button" className="vg-hero-shot" onClick={() => open(hero)} aria-label={`Enlarge screenshot: ${hero.title}`}>
            <img src={assetUrl(data.slug, hero.file)} alt={hero.alt} width={hero.width} height={hero.height} />
          </button>
        )}
      </header>

      <div className="vg-layout">
        <nav className="vg-toc" aria-label="In this guide">
          <span className="vg-toc-label">In this guide</span>
          {nav.map(([id, label], i) => (
            <a key={id} href={`#${id}`} className={active === id ? "is-active" : ""}><span>{i + 1}</span>{label}</a>
          ))}
          <p className="vg-toc-hint">Select any screenshot to enlarge it.</p>
        </nav>

        <main className="vg-content">
          {data.sections.map((s) => (
            <section key={s.id} id={s.id} className="vg-section">
              <p className="vg-eyebrow">{s.eyebrow}</p>
              <h2>{s.title}</h2>
              {s.intro && <div className="vg-intro">{s.intro}</div>}
              {s.steps && (
                <ol className="vg-steps">
                  {s.steps.map((st, i) => <li key={i}><b>{i + 1}</b><div><strong>{st.title}</strong><span>{st.body}</span></div></li>)}
                </ol>
              )}
              {s.cards && (
                <div className="vg-cards">
                  {s.cards.map((c) => <article key={c.title}><b>{c.title}</b><span>{c.body}</span></article>)}
                </div>
              )}
              {s.figures && (
                <div className={s.pair ? "vg-pair" : "vg-stack"}>
                  {s.figures.map((k) => data.figures[k] && <Shot key={k} slug={data.slug} figure={data.figures[k]} onOpen={open} compact={s.pair} />)}
                </div>
              )}
              {s.table && (
                <div className="vg-table"><table>
                  <thead><tr>{s.table.head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
                  <tbody>{s.table.rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody>
                </table></div>
              )}
              {s.tip && <p className="vg-tip">{s.tip}</p>}
              {s.note && <p className="vg-note">{s.note}</p>}
            </section>
          ))}

          <section id="faq" className="vg-section">
            <p className="vg-eyebrow">Questions</p>
            <h2>FAQ</h2>
            <div className="vg-faq">
              {data.faq.map((f) => <details key={f.q}><summary>{f.q}</summary><div>{f.a}</div></details>)}
            </div>
            <div className="vg-changelog"><PluginChangelog pluginId={data.pluginId} maxEntries={3} /></div>
            <p className="vg-fine">{data.demoNote ?? "Screenshots show Southern Cross Training College, a fictional college built for this guide on Moodle 5.3."} Moodle™ is a registered trademark of Moodle Pty Ltd. LMS Labs is not affiliated with or endorsed by Moodle Pty Ltd.</p>
          </section>
        </main>
      </div>

      {lightbox && (
        <div className="vg-lightbox" role="dialog" aria-modal="true" aria-label="Screenshot preview" onClick={(e) => { if (e.target === e.currentTarget) setLightbox(null); }}>
          <div className="vg-lightbox-bar"><span>{lightbox.title}</span><button type="button" onClick={() => setLightbox(null)}><X size={18} /> Close</button></div>
          <div className="vg-lightbox-body">
            <div className="vg-lightbox-shot">
              <img src={assetUrl(data.slug, lightbox.file)} alt={lightbox.alt} />
              {lightbox.callouts?.map((c, i) => <span key={i} className="vg-ring" style={{ left: c.left, top: c.top, width: c.width, height: c.height }}><b>{i + 1}</b></span>)}
            </div>
            {lightbox.callouts && lightbox.callouts.length > 0 && (
              <ol className="vg-legend vg-legend-dark">{lightbox.callouts.map((c, i) => <li key={i}><b>{i + 1}</b><span>{c.label}</span></li>)}</ol>
            )}
          </div>
        </div>
      )}
    </div>
  );

  const mk = data.marketplace;
  return (
    <>
      <Navigation />
      <main className="vg-page">
        {mk && marketplaceTab ? (
          <Tabs defaultValue="guide">
            <TabsList aria-label={`${data.name} documentation and marketplace`} className="vg-tabs">
              <TabsTrigger value="guide">Visual guide</TabsTrigger>
              <TabsTrigger value="marketplace">Marketplace</TabsTrigger>
            </TabsList>
            <TabsContent value="guide" forceMount className="vg-tab-panel">{guide}</TabsContent>
            <TabsContent value="marketplace" className="vg-marketplace">
              {marketplaceTab}
            </TabsContent>
          </Tabs>
        ) : guide}

        <section className="vg-release">
          <div>
            <p className="vg-eyebrow">LMS Labs · {data.kind}</p>
            <h2>{data.name} · release and access</h2>
            <p>{data.releaseNote}</p>
            <p className="vg-release-detail">Component <code>{data.component}</code> · {data.compatibility}</p>
            <Link href="/docs" className="vg-back"><ArrowLeft size={16} /> Back to documentation</Link>
          </div>
          <aside className="vg-acquisition">
            <p><ShieldCheck size={17} /> One-time access</p>
            <strong>{price}</strong>
            {decision.safe && decision.url
              ? <a className="vg-download" href={decision.url}><ArrowDownToLine size={17} /> Download verified release</a>
              : <span className="vg-pending">Download is unavailable until a release is present and has completed verification.</span>}
            <a className="vg-back" href="https://moodle.org/plugins" target="_blank" rel="noopener noreferrer"><ExternalLink size={15} /> Moodle Plugins Directory</a>
          </aside>
        </section>
      </main>
      <Footer />
    </>
  );
}

export default VisualPluginGuide;
