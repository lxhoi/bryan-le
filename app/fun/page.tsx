import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { PlayGrid } from "@/components/PlayGrid";

export const metadata: Metadata = { title: "Fun" };

export default function Fun() {
  return (
    <div className="page">
      <h1 className="sr">Fun</h1>
      <PlayGrid />
      <Footer />
    </div>
  );
}
