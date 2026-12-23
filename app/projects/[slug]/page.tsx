import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Art } from "@/components/Art";
import { Contents } from "@/components/Contents";
import { Footer } from "@/components/Footer";
import { projects } from "@/content/site";

type Props = { params: Promise<{ slug: string }> };

// Projects with an `href` link elsewhere, so they have no page here.
const studies = projects.filter((p) => !p.href);

export const dynamicParams = false;
export const generateStaticParams = () => studies.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = studies.find((x) => x.slug === slug);
  return { title: p?.title, description: p?.summary };
}

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const index = studies.findIndex((x) => x.slug === slug);
  if (index < 0) notFound();
  const p = studies[index];
  const next = studies[(index + 1) % studies.length];

  return (
    <>
      <header className="top crumbs">
        <Link href="/">← Work</Link>
        <span aria-hidden="true">/</span>
        <span className="crumbs-here">{p.title}</span>
      </header>
      <Contents sections={p.sections.map(({ id, label, child }) => ({ id, label, child }))} />
      <article className="page study">
        <Art name={p.art} image={p.image} ratio={4 / 3} />
        <h1 className="serif">{p.title}</h1>
        <p className="study-summary">{p.summary}</p>
        <dl className="study-meta">
          {p.meta.map((m) => (
            <div key={m.label}><dt>{m.label}</dt><dd>{m.value}</dd></div>
          ))}
        </dl>
        {p.sections.map((s) => (
          <section key={s.id} id={s.id}>
            <p className="study-label">{s.label}</p>
            <h2 className="serif">{s.title}</h2>
            {s.body.map((b) => <p key={b}>{b}</p>)}
            {s.figure && (
              <figure>
                <Art name={s.figure.art} image={s.figure.image} ratio={16 / 9} />
                <figcaption>{s.figure.caption}</figcaption>
              </figure>
            )}
          </section>
        ))}
        {next !== p && (
          <Link className="study-next" href={`/projects/${next.slug}/`}>
            <span>Next project</span>
            <span className="serif">{next.title} →</span>
          </Link>
        )}
        <Footer />
      </article>
    </>
  );
}
