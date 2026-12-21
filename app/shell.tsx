"use client";
import Link from "next/link";
import { ArrowUpRight, Menu, X, ChevronDown } from "lucide-react";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { pages, services, slug } from "./data";
function Brand() {
  return (
    <Link href="/" className="brand">
      <span />
      Seereen <b>AI</b>
    </Link>
  );
}
const groups = [
  ["Services", "services", ...services.map((s) => "services/" + slug(s[0]))],
  ["Industries", "industries"],
  ["Solutions", "solutions"],
  ["Labs", "labs"],
  ["Company", "about", "case-studies", "insights", "careers"],
];
export function Header() {
  const [mobile, setMobile] = useState(false),
    [open, set] = useState("");
  const path = usePathname();
  useEffect(() => {
    function close(e: Event) {
      if (
        e instanceof KeyboardEvent
          ? e.key === "Escape"
          : !(e.target as Element).closest("header")
      ) {
        set("");
        setMobile(false);
      }
    }
    document.addEventListener("click", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("click", close);
      document.removeEventListener("keydown", close);
    };
  }, []);
  return (
    <header
      className={path === "/" ? "home" : ""}
      onClick={(e) => {
        if ((e.target as Element).closest("a")) {
          set("");
          setMobile(false);
        }
      }}
    >
      <div className="wrap flex items-center justify-between">
        <Brand />
        <nav className={mobile ? "shown" : ""}>
          {groups.map(([label, p, ...rest]) =>
            rest.length ? (
              <div key={p} className="relative">
                <button
                  aria-expanded={open === label}
                  onClick={() => set(open === label ? "" : label)}
                >
                  {label}
                  <ChevronDown size={14} />
                </button>
                {open === label && (
                  <div className="drop">
                    {[p, ...rest].map((x, i) => (
                      <Link key={x} href={"/" + x}>
                        {pages[x]?.[0] || services[i - 1][0]}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link key={p} href={"/" + p}>
                {label}
              </Link>
            ),
          )}
          <Link className="mobileOnly" href="/contact">
            Book a Free Consultation
          </Link>
        </nav>
        <Link href="/project" className="pill outlineBtn">
          Start a Project <ArrowUpRight size={17} />
        </Link>
        <button
          className="mobileOnly"
          aria-label="Toggle menu"
          aria-expanded={mobile}
          onClick={() => setMobile(!mobile)}
        >
          {mobile ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
export function Footer() {
  return (
    <footer>
      <div className="wrap grid gap-10 md:grid-cols-4">
        <div>
          <Brand />
        </div>
        {[
          ["services", "industries", "solutions"],
          ["about", "labs", "case-studies", "insights", "careers"],
          ["assessment", "project", "contact"],
        ].map((g) => (
          <div key={g[0]}>
            {g.map((p) => (
              <Link key={p} href={"/" + p}>
                {pages[p][0]}
              </Link>
            ))}
          </div>
        ))}
      </div>
    </footer>
  );
}
