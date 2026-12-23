import type { Metadata } from "next";
import { Art } from "@/components/Art";
import { Footer } from "@/components/Footer";
import { about } from "@/content/site";

export const metadata: Metadata = { title: "About" };

export default function About() {
  return (
    <div className="page">
      <div className="bio">
        <h1 className="serif">{about.intro}</h1>
        {about.body.map((p) => <p key={p}>{p}</p>)}
      </div>
      <h2 className="sr">Experience</h2>
      <ul className="jobs">
        {about.experience.map((e) => (
          <li key={e.year}>
            <span>{e.year}</span>
            <div><h3>{e.place}</h3><p>{e.role}</p></div>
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
