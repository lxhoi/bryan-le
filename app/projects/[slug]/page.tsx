import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Art } from "@/components/Art";
import { Clip } from "@/components/Clip";
import { Contents } from "@/components/Contents";
import { Footer } from "@/components/Footer";
import { Icon } from "@/components/Icon";
import { Rich, T } from "@/components/Lang";
import { Pair } from "@/components/Pair";
import { Shot } from "@/components/Shot";
import { projects, type Figure } from "@/content/site";
import { en, l } from "@/content/text";

type Props = { params: Promise<{ slug: string }> };

// Projects with an `href` link elsewhere, so they have no page here.
const studies = projects.filter((p) => !p.href);

export const dynamicParams = false;
export const generateStaticParams = () => studies.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = studies.find((x) => x.slug === slug);
  return { title: p && en(p.title), description: p && en(p.summary) };
}

const Figures = ({ list }: { list?: Figure[] }) =>
  list?.map((f) => (
    <figure key={en(f.title ?? f.caption ?? "")}>
      {f.pair ? <Pair {...f} /> : f.video ? <Clip {...f} /> : f.image ? <Shot {...f} /> : <Art name={f.art ?? "steps"} ratio={16 / 9} />}
      {f.caption && <figcaption><T text={f.caption} /></figcaption>}
    </figure>
  ));

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const index = studies.findIndex((x) => x.slug === slug);
  if (index < 0) notFound();
  const p = studies[index];
  const next = studies[(index + 1) % studies.length];

  return (
    <>
      <header className="top crumbs">
        <Link href="/">← <T text={l("Work", "Dự án")} /></Link>
        <span aria-hidden="true">/</span>
        <span className="crumbs-here"><T text={p.title} /></span>
      </header>
      <Contents sections={p.sections.map(({ id, label, child }) => ({ id, label, child }))} />
      <article className="page study">
        {p.video ? <Clip video={p.video.src} image={p.image} ratio={4 / 3} alt={p.video.alt} /> : <Art name={p.art} image={p.image} ratio={4 / 3} />}
        <h1 className="title"><T text={p.title} /></h1>
        <p className="study-summary"><T text={p.summary} /></p>
        <dl className="study-meta">
          {p.meta.map((m) => (
            <div key={en(m.label)} data-wide={m.items ? true : undefined}>
              <dt><Icon name={m.icon} /><T text={m.label} /></dt>
              <dd><T text={m.value} /></dd>
              {m.note && <dd className="fact-note"><T text={m.note} /></dd>}
              {m.items && (
                <dd><ul>{m.items.map((x) => <li key={en(x.text)}><Icon name={x.icon} /><T text={x.text} /></li>)}</ul></dd>
              )}
            </div>
          ))}
        </dl>
        {p.sections.map((s) => (
          <section key={s.id} id={s.id} data-child={s.child || undefined}>
            <p className="study-label">{s.badge && <b><T text={s.badge} /></b>}<T text={s.label} /></p>
            <h2 className="title"><T text={s.title} /></h2>
            {s.body.map((b) => <p key={en(b)}><Rich text={b} /></p>)}
            {s.pull && <p className="pull"><T text={s.pull} /></p>}
            {s.bars && (
              <figure className="bars">
                <dl>
                  {s.bars.rows.map((x) => (
                    <div key={en(x.label)} data-accent={x.accent || undefined}><dt><T text={x.label} /></dt><dd>{<T text={x.value} />}<i style={{ width: `${x.share * 100}%` }} /></dd></div>
                  ))}
                </dl>
                <figcaption><T text={s.bars.note} /></figcaption>
              </figure>
            )}
            {s.stats && (
              <dl className="stats">
                {s.stats.map((x) => <div key={en(x.text)} data-accent={x.accent || undefined}><dt><T text={x.text} /></dt><dd>{x.value}</dd></div>)}
              </dl>
            )}
            <Figures list={s.figures?.filter((f) => f.early)} />
            {s.compare && (
              <table className="compare" data-kind={s.compare.kind}>
                <thead>
                  <tr><td /><th scope="col"><span>{s.compare.kind === "change" && <Icon name="cross" />}<T text={s.compare.before} /></span></th><th scope="col"><span>{s.compare.kind === "change" && <Icon name="check" />}<T text={s.compare.after} /></span></th></tr>
                </thead>
                <tbody>
                  {s.compare.rows.map((row) => (
                    <tr key={en(row.label)}><th scope="row"><T text={row.label} /></th><td><T text={row.before} /></td><td><T text={row.after} /></td></tr>
                  ))}
                </tbody>
              </table>
            )}
            {s.cost && <p className="cost"><Icon name="scale" /><span><b><T text={l("The cost", "Cái giá")} /></b> <T text={s.cost} /></span></p>}
            {s.cards && (
              <div className="cards">
                {s.cards.map((c) => (
                  <div key={en(c.title)}>
                    <h3><Icon name={c.icon} /><T text={c.title} /></h3>
                    <dl>{c.rows.map((x) => <div key={en(x.text)}>{x.label && <dt><T text={x.label} /></dt>}<dd><T text={x.text} /></dd></div>)}</dl>
                  </div>
                ))}
              </div>
            )}
            {s.groups && (
              <div className="groups">
                {s.groups.map((g) => (
                  <div key={en(g.title)} data-moved={g.moved || undefined}>
                    <h3>{g.icon && <Icon name={g.icon} />}<T text={g.title} /></h3>
                    <ul>{g.items.map((x) => <li key={en(x)}><T text={x} /></li>)}</ul>
                  </div>
                ))}
              </div>
            )}
            {s.palettes?.map((g) => (
              <div className="palette" key={en(g.title)}>
                <h3><T text={g.title} /></h3>
                <ul>{g.colors.map((c) => <li key={c.hex}><i style={{ background: c.hex }} /><span>{c.hex}</span><T text={c.use} /></li>)}</ul>
              </div>
            ))}
            {s.flows?.map((f) => (
              <div className="flow" key={en(f.title)}>
                <h3><T text={f.title} /></h3>
                <ol>{f.steps.map((x) => <li key={en(x.text)} data-ask={x.ask || undefined}><T text={x.text} /></li>)}</ol>
              </div>
            ))}
            <Figures list={s.figures?.filter((f) => !f.early)} />
            {s.source && <p className="study-source"><T text={l("Source: ", "Nguồn: ")} /><T text={s.source} /></p>}
          </section>
        ))}
        {next !== p && (
          <Link className="study-next" href={`/projects/${next.slug}/`}>
            <span><T text={l("Next project", "Dự án tiếp theo")} /></span>
            <span className="title"><T text={next.title} /> →</span>
          </Link>
        )}
        <Footer />
      </article>
    </>
  );
}
