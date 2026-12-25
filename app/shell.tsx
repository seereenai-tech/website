"use client";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { pages, services, slug } from "./data";
import { email, phones, primaryPhone } from "./contact-details";
import { CookieSettings } from "./cookie-settings";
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
function highlight(
  e: React.FocusEvent<HTMLElement> | React.PointerEvent<HTMLElement>,
) {
  const nav = e.currentTarget;
  const item = (e.target as HTMLElement).closest<HTMLElement>(
    "nav > a, nav > .relative",
  );
  if (!item || !window.matchMedia("(min-width: 921px)").matches) return;
  const previous = parseFloat(nav.style.getPropertyValue("--start"));
  const direction = !nav.hasAttribute("data-lit")
    ? "enter"
    : item.offsetLeft > previous
      ? "right"
      : "left";
  if (previous === item.offsetLeft && nav.hasAttribute("data-lit")) return;
  nav.style.setProperty("--start", item.offsetLeft + "px");
  nav.style.setProperty(
    "--end",
    nav.clientWidth - item.offsetLeft - item.offsetWidth + "px",
  );
  nav.setAttribute("data-lit", direction);
}
export function Header() {
  const [mobile, setMobile] = useState(false),
    [open, set] = useState("");
  const path = usePathname();
  const menuButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    function close(e: Event) {
      if (
        e instanceof KeyboardEvent
          ? e.key === "Escape"
          : !(e.target as Element).closest("header")
      ) {
        if (e instanceof KeyboardEvent) {
          if (mobile) menuButton.current?.focus();
          else if (open)
            document
              .querySelector<HTMLButtonElement>(
                'header nav button[aria-expanded="true"]',
              )
              ?.focus();
        }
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
  }, [mobile, open]);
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
        <button
          ref={menuButton}
          className="mobileOnly order-last"
          aria-label={mobile ? "Close menu" : "Open menu"}
          aria-controls="main-nav"
          aria-expanded={mobile}
          onClick={() => setMobile(!mobile)}
        >
          {mobile ? "Close" : "Menu"}
        </button>
        <nav
          id="main-nav"
          aria-label="Main"
          onPointerOver={highlight}
          onFocus={highlight}
          onPointerLeave={(e) => e.currentTarget.removeAttribute("data-lit")}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) {
              e.currentTarget.removeAttribute("data-lit");
              set("");
              if (e.relatedTarget !== menuButton.current) setMobile(false);
            }
          }}
          className={mobile ? "shown" : ""}
        >
          <span className="glide" aria-hidden="true" />
          {groups.map(([label, p, ...rest]) =>
            rest.length ? (
              <div key={p} className="relative">
                <button
                  aria-expanded={open === label}
                  onClick={() => set(open === label ? "" : label)}
                >
                  {label}
                  <span className="caret" aria-hidden="true" />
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
              <Link
                key={p}
                aria-current={path === "/" + p ? "page" : undefined}
                href={"/" + p}
              >
                {label}
              </Link>
            ),
          )}
          <Link className="mobileOnly" href="/contact">
            Book a Free Consultation
          </Link>
        </nav>
        <Link href="/project" className="pill outlineBtn">
          Start a Project <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </header>
  );
}
function SocialLinks() {
  return (
    <div className="footerSocials flex gap-1 -ml-3">
      <a
        href={"https://wa.me/" + primaryPhone.slice(1)}
        aria-label="WhatsApp"
        title="WhatsApp"
        target="_blank"
        rel="noopener noreferrer"
      >
        <svg
          width="23"
          height="23"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
            d="M3.6 17A9.7 9.7 0 1 1 7 20.4L2.2 22Z"
          />
          <path
            fill="currentColor"
            d="M8.6 6.8c.4 0 .6.1.8.6l1 2.2c.2.6-.4 1.1-1 1.8a8 8 0 0 0 3.6 3c.3.1.5 0 .7-.2l1-1.2c.2-.2.4-.2.7-.1l2.2 1.1c.4.2.3 1.2-.1 1.9-.6 1-2 1.5-3.2 1.2-3.5-.8-7.7-4.7-7.7-7.7 0-1.4 1-2.6 2-2.6Z"
          />
        </svg>
      </a>
      <a
        href="https://www.instagram.com/seereen.ai"
        aria-label="Instagram"
        title="Instagram"
        target="_blank"
        rel="noopener noreferrer"
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          aria-hidden="true"
        >
          <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
          <circle cx="12" cy="12" r="4.5" />
          <circle
            cx="17.7"
            cy="6.4"
            r="1.2"
            fill="currentColor"
            stroke="none"
          />
        </svg>
      </a>
      <a
        href="https://www.linkedin.com/company/seereen-ai"
        aria-label="LinkedIn"
        title="LinkedIn"
        target="_blank"
        rel="noopener noreferrer"
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M4 2h16a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm2.6 3a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 0 0 0-3.4ZM5.1 9.7V19h3V9.7h-3Zm5 0V19h3v-4.6c0-1.4.3-2.4 1.7-2.4s1.5 1.2 1.5 2.5V19h3v-5.1c0-2.7-.6-4.5-3.5-4.5-1.4 0-2.4.8-2.8 1.5V9.7h-2.9Z"
          />
        </svg>
      </a>
    </div>
  );
}
export function Footer() {
  return (
    <footer id="business">
      <div className="wrap grid gap-10 md:grid-cols-4">
        <div>
          <Brand />
          <div className="mt-6">
            <a className="wrap-anywhere" href={"mailto:" + email}>
              {email}
            </a>
            {phones.map(({ number, label }) => (
              <a key={number} href={"tel:" + number}>
                {label}
              </a>
            ))}
          </div>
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
            {g.includes("contact") && <SocialLinks />}
          </div>
        ))}
      </div>
      <div className="wrap footerBase">
        <div className="policyLinks" role="navigation" aria-label="Policies">
          <Link href="/privacy-policy">Privacy policy</Link>
          <Link href="/terms-and-conditions">Terms &amp; conditions</Link>
          <Link href="/cookie-policy">Cookie policy</Link>
          <CookieSettings />
          <Link href="/refund-policy">Refund policy</Link>
          <Link href="/accessibility">Accessibility</Link>
        </div>
        <small>© 2027 SeereenAI. All rights reserved.</small>
      </div>
    </footer>
  );
}
