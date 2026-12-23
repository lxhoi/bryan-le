import type { Metadata } from "next";
import { Art } from "@/components/Art";
import { Footer } from "@/components/Footer";
import { T } from "@/components/Lang";
import { about } from "@/content/site";
import { en, l } from "@/content/text";

export const metadata: Metadata = { title: "About" };

export default function About() {
  return (
    <div className="page">
      <div className="bio">
        <h1 className="serif"><T text={about.intro} /></h1>
        {about.body.map((p) => <p key={en(p)}><T text={p} /></p>)}
      </div>
      <h2 className="sr"><T text={l("Experience", "Kinh nghiệm")} /></h2>
      <ul className="jobs">
        {about.experience.map((e) => (
          <li key={e.year}>
            <span>{e.year}</span>
            <div><h3><T text={e.place} /></h3><p><T text={e.role} /></p></div>
          </li>
        ))}
      </ul>
      <ul className="masonry photos">
        {about.photos.map((p) => (
          <li key={p.alt}><Art name={p.art} image={p.image} ratio={p.ratio} alt={p.image ? p.alt : ""} /></li>
        ))}
      </ul>
      <Footer />
    </div>
  );
}
