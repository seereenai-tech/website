import "@fontsource-variable/manrope";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "./style.css";
import "./experience.css";
import { Motion } from "./experience";
import { Header, Footer } from "./shell";
export const metadata = {
  title: {
    default: "Seereen AI — Engineering Intelligence Into Business",
    template: "%s | Seereen AI",
  },
  description:
    "Custom software, autonomous agents and AI transformation for businesses and enterprises.",
  icons: { icon: "/logo.png" },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <Motion />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
