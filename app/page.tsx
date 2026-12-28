import Link from "next/link";
import { Art } from "@/components/Art";
import { Footer } from "@/components/Footer";
import { T } from "@/components/Lang";
import { projects, site, type Project } from "@/content/site";

function Card({ project: p, order }: { project: Project; order: number }) {
  const inner = (
    <>
      <Art name={p.art} image={p.image} gif={p.gif} thumb={p.thumb} ratio={p.ratio} />
      <div className="card-line">
        <h2><T text={p.title} /></h2>
        <span aria-hidden="true">/</span>
        <p><T text={p.status} /></p>
      </div>
    </>
  );
  const style = { order, "--i": order } as React.CSSProperties;
  return p.href ? (
    <a className="card" style={style} href={p.href} target="_blank" rel="noreferrer">{inner}</a>
  ) : (
    <Link className="card" style={style} href={`/projects/${p.slug}/`}>{inner}</Link>
  );
}

export default function Work() {
  return (
    <div className="page">
      <h1 className="sr">{site.name}, <T text={site.tagline} /></h1>
      <div className="work">
        {[0, 1].map((col) => (
          <div key={col} className="work-col">
            {projects.map((p, i) => i % 2 === col && <Card key={p.slug} project={p} order={i} />)}
          </div>
        ))}
      </div>
      <Footer />
    </div>
  );
}
