import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Keshma Eesara Salgado — Creative Designer & Video Editor",
  description:
    "Keshma Eesara Salgado is a creative designer, video editor and digital storyteller based in Sri Lanka. Explore selected visual design, motion and video work.",
  openGraph: {
    title: "Keshma Eesara Salgado — Creative Designer",
    description:
      "Designing ideas into visual experiences. Creative design, video editing and digital storytelling from Sri Lanka.",
    type: "website",
  },
  icons: {
    icon: "/keshma-favicon.png",
    shortcut: "/keshma-favicon.png",
    apple: "/keshma-favicon.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
