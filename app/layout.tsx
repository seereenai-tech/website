import "@fontsource-variable/manrope";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "./style.css";
import "./experience.css";
import "./interior.css";
import { Motion } from "./experience";
import { Header, Footer } from "./shell";
import type { Metadata } from "next";
import { site, indexable } from "./seo";
export const metadata: Metadata = {
  metadataBase: site,
  applicationName: "Seereen AI",
  robots: indexable
    ? {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      }
    : { index: false, follow: false },
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
  icons: { icon: "/logo.png" },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skipLink" href="#content">
          Skip to content
        </a>
        <Header />
        <Motion />
        <main id="content" tabIndex={-1}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
