import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Art } from "@/components/Art";
import { Clip } from "@/components/Clip";
import { Contents } from "@/components/Contents";
import { Footer } from "@/components/Footer";
import { Icon } from "@/components/Icon";
import { T } from "@/components/Lang";
import { Shot } from "@/components/Shot";
import { projects, type Compare, type Decision, type Fact, type Figure, type Section } from "@/content/site";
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

const Why = ({ problem, choice, dropped, cost }: Decision) => (
  <dl className="why">
    <div><dt><T text={l("Problem", "Vấn đề")} /></dt><dd><T text={problem} /></dd></div>
    <div data-tone="new"><dt><T text={l("My choice", "Mình chọn")} /></dt><dd><T text={choice} /></dd></div>
    <div><dt><T text={l("Dropped", "Đã bỏ")} /></dt><dd><T text={dropped} /></dd></div>
    <div><dt><T text={l("Trade-off", "Đánh đổi")} /></dt><dd><T text={cost} /></dd></div>
  </dl>
);

const Facts = ({ list }: { list: Fact[] }) => (
  <dl className="study-meta">
    {list.map((m) => (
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
);

const Highlights = ({ before, after, items }: NonNullable<Section["highlights"]>) => (
  <ol className="highlights">
    {items.map((h, i) => (
      <li key={h.to}>
        <h3><span aria-hidden="true">{i + 1}</span><T text={h.title} /></h3>
        <div className="close-ups">
          {([["old", before, h.before], ["new", after, h.after]] as const).map(([tone, label, x]) => (
            <div key={tone} data-tone={tone}>
              <Shot {...x} close={x.ratio < 1 ? 1 : 16 / 10} />
              <div className="close-say">
                <p className="pair-label"><Icon name={tone === "old" ? "cross" : "check"} /><T text={label} /></p>
                <p><T text={x.say} /></p>
              </div>
            </div>
          ))}
        </div>
        <a className="more" href={`#${h.to}`}><T text={l("See the full screens", "Xem cả màn hình")} /> ↓</a>
      </li>
    ))}
  </ol>
);

const Figures = ({ list }: { list?: Figure[] }) =>
  list?.map((f) => (
    <figure key={f.video ?? f.pair?.[0].image ?? f.image ?? en(f.caption ?? "")} id={f.id} data-phones={f.phones || undefined}>
      {f.title && <h3><T text={f.title} /></h3>}
      {f.pair ? (
        <div className="pair">
          {f.pair.map((x) => (
            <div key={x.image} data-tone={x.tone}>
              <div className={x.say ? "pair-say" : undefined}>
                <p className="pair-label">{x.tone && <Icon name={x.tone === "old" ? "cross" : "check"} />}<T text={x.label} /></p>
                {x.say && <p><T text={x.say} /></p>}
              </div>
              <Shot image={x.image} alt={x.alt} ratio={x.ratio} marks={x.tone && x.marks} />
            </div>
          ))}
        </div>
      ) : f.video ? <Clip {...f} /> : f.image ? <Shot image={f.image} alt={f.alt} ratio={f.ratio} /> : <Art name={f.art ?? "steps"} ratio={16 / 9} />}
      {f.caption && <figcaption><T text={f.caption} /></figcaption>}
      {f.decision && <Why {...f.decision} />}
    </figure>
  ));

const Upgrades = ({ title, before, after, areas }: NonNullable<Section["upgrades"]>) => (
  <div className="upgrades">
    {title && <h3 className="upgrades-title"><T text={title} /></h3>}
    <p className="upgrades-head" aria-hidden="true"><span><T text={before} /></span><span><T text={after} /></span></p>
    {areas.map((a) => (
      <div key={en(a.title)}>
        <h4><Icon name={a.icon} /><T text={a.title} /></h4>
        <ul>
          {a.rows.map((r) => (
            <li key={r.to}>
              <a href={`#${r.to}`}>
                <span data-tone="old"><Icon name="cross" /><span><span className="sr"><T text={before} />: </span><T text={r.before} /></span></span>
                <span data-tone="new"><Icon name="check" /><span><span className="sr"><T text={after} />: </span><T text={r.after} /></span></span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    ))}
  </div>
);

const CompareTable = ({ before, after, rows }: Compare) => (
  <table className="compare">
    <thead>
      <tr><td /><th scope="col"><T text={before} /></th><th scope="col"><T text={after} /></th></tr>
    </thead>
    <tbody>
      {rows.map((row) => (
        <tr key={en(row.label)}><th scope="row"><T text={row.label} /></th><td><T text={row.before} /></td><td><T text={row.after} /></td></tr>
      ))}
    </tbody>
  </table>
);

const CardSort = ({ hard, cards }: NonNullable<Section["sort"]>) => {
  const total = cards.reduce((sum, g) => sum + g.cards.length, 0);
  return (
    <div className="sort">
      <h3><T text={l("Cards that fitted two groups", "Những thẻ khó xếp")} /></h3>
      <CompareTable {...hard} />
      <details>
        <summary><T text={l(`See all ${total} cards`, `Xem cả ${total} thẻ`)} /></summary>
        <p><T text={l("Cards in bold gold were hard to place.", "Thẻ in đậm màu vàng là thẻ khó xếp.")} /></p>
        <div className="sort-cards">
          {cards.map((g) => (
            <div key={en(g.title)}>
              <h4><T text={g.title} /> <span>{g.cards.length}</span></h4>
              <ul>{g.cards.map(([text, tricky]) => <li key={en(text)} data-hard={tricky}><T text={text} /></li>)}</ul>
            </div>
          ))}
        </div>
      </details>
    </div>
  );
};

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
      <Contents sections={p.sections.filter((s) => !s.child).map(({ id, label }) => ({ id, label }))} />
      <article className="page study">
        {p.video ? <Clip video={p.video.src} image={p.image} ratio={4 / 3} alt={p.video.alt} /> : <Art name={p.art} image={p.image} ratio={4 / 3} />}
        <h1 className="title"><T text={p.title} /></h1>
        <p className="study-summary"><T text={p.summary} /></p>
        {p.sections.map((s) => (
          <section key={s.id} id={s.id} data-child={s.child || undefined}>
            <p className="study-label"><T text={s.label} /></p>
            <h2 className="title"><T text={s.title} /></h2>
            {s.body.map((b) => <p key={en(b)}><T text={b} /></p>)}
            {s.facts && <Facts list={p.meta} />}
            {s.highlights && <Highlights {...s.highlights} />}
            {s.upgrades && <Upgrades {...s.upgrades} />}
            <Figures list={s.figures?.filter((f) => f.early)} />
            {!s.sort && s.compare && <CompareTable {...s.compare} />}
            {s.groups && (
              <div className="groups">
                {s.groups.map((g) => (
                  <div key={en(g.title)} data-moved={g.moved || undefined}>
                    <h3><T text={g.title} /></h3>
                    <ul>{g.items.map((x) => <li key={en(x)}><T text={x} /></li>)}</ul>
                  </div>
                ))}
              </div>
            )}
            {s.sort && <CardSort {...s.sort} />}
            {s.sort && <h3><T text={l("What changed in the structure", "IA thay đổi ở đâu")} /></h3>}
            {s.sort && s.compare && <CompareTable {...s.compare} />}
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
