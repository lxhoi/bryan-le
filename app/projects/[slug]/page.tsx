import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Art } from "@/components/Art";
import { Clip } from "@/components/Clip";
import { Contents } from "@/components/Contents";
import { Footer } from "@/components/Footer";
import { Graphic } from "@/components/Graphic";
import { T } from "@/components/Lang";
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
    <figure key={en(f.caption)}>
      {f.graphic ? <Graphic name={f.graphic} alt={f.alt} /> : f.video ? <Clip {...f} /> : f.image ? <Shot {...f} /> : <Art name={f.art ?? "steps"} ratio={16 / 9} />}
      <figcaption><T text={f.caption} /></figcaption>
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
        <Art name={p.art} image={p.image} ratio={4 / 3} />
        <h1 className="serif"><T text={p.title} /></h1>
        <p className="study-summary"><T text={p.summary} /></p>
        <dl className="study-meta">
          {p.meta.map((m) => (
            <div key={en(m.label)}><dt><T text={m.label} /></dt><dd><T text={m.value} /></dd></div>
          ))}
        </dl>
        {p.sections.map((s) => (
          <section key={s.id} id={s.id}>
            <p className="study-label"><T text={s.label} /></p>
            <h2 className="serif"><T text={s.title} /></h2>
            {s.body.map((b) => <p key={en(b)}><T text={b} /></p>)}
            <Figures list={s.figures?.filter((f) => f.early)} />
            {s.compare && (
              <table className="compare">
                <thead>
                  <tr><td /><th scope="col"><T text={s.compare.before} /></th><th scope="col"><T text={s.compare.after} /></th></tr>
                </thead>
                <tbody>
                  {s.compare.rows.map((row) => (
                    <tr key={en(row.label)}><th scope="row"><T text={row.label} /></th><td><T text={row.before} /></td><td><T text={row.after} /></td></tr>
                  ))}
                </tbody>
              </table>
            )}
            <Figures list={s.figures?.filter((f) => !f.early)} />
          </section>
        ))}
        {next !== p && (
          <Link className="study-next" href={`/projects/${next.slug}/`}>
            <span><T text={l("Next project", "Dự án tiếp theo")} /></span>
            <span className="serif"><T text={next.title} /> →</span>
          </Link>
        )}
        <Footer />
      </article>
    </>
  );
}
