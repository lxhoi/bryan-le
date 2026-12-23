import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { T } from "@/components/Lang";
import { PlayGrid } from "@/components/PlayGrid";
import { l } from "@/content/text";

export const metadata: Metadata = { title: "Fun" };

export default function Fun() {
  return (
    <div className="page">
      <h1 className="sr"><T text={l("Fun", "Vui")} /></h1>
      <PlayGrid />
      <Footer />
    </div>
  );
}
