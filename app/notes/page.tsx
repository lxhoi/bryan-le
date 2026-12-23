import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { T } from "@/components/Lang";
import { NoteWall } from "@/components/NoteWall";
import { l } from "@/content/text";

export const metadata: Metadata = { title: "Notes" };

export default function Notes() {
  return (
    <div className="page">
      <h1 className="sr"><T text={l("Notes", "Ghi chú")} /></h1>
      <NoteWall />
      <Footer />
    </div>
  );
}
