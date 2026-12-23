import type { Metadata, Viewport } from "next";
import "@fontsource-variable/hanken-grotesk";
import "@fontsource-variable/newsreader";
import "./globals.css";
import { Cursor } from "@/components/Cursor";
import { Shell } from "@/components/Shell";
import { site } from "@/content/site";
import { en } from "@/content/text";

export const metadata: Metadata = {
  metadataBase: site.url ? new URL(site.url) : undefined,
  title: { default: `${site.name} | ${en(site.tagline)}`, template: `%s | ${site.name}` },
  description: en(site.description),
};

export const viewport: Viewport = { themeColor: "#FFFFFF" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body><Shell>{children}</Shell><Cursor /></body>
    </html>
  );
}
