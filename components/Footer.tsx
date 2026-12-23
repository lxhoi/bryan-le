import { contacts, site } from "@/content/site";
import { en } from "@/content/text";
import { T } from "./Lang";

export function Footer() {
  return (
    <footer className="foot">
      <span>© {site.name}</span>
      {[...contacts, ...site.socials].filter((c) => c.url).map((c) => (
        <a key={en(c.label)} href={c.url} {...(c.url.startsWith("http") && { target: "_blank", rel: "noreferrer" })}>
          <T text={c.label} />
        </a>
      ))}
    </footer>
  );
}
