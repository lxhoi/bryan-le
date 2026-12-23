import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { NoteWall } from "@/components/NoteWall";

export const metadata: Metadata = { title: "Notes" };

export default function Notes() {
  return (
    <div className="page">
      <h1 className="sr">Notes</h1>
      <NoteWall />
      <Footer />
    </div>
  );
}
