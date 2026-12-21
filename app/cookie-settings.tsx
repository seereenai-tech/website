"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";

const key = "seereen.analytics.v1";
const id = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "";
const enabled = /^G-[A-Z0-9]+$/.test(id);
type Choice = "allow" | "decline" | null;

function read(): Choice {
  try {
    const value = localStorage.getItem(key);
    return value === "allow" || value === "decline" ? value : null;
  } catch {
    return "decline";
  }
}

function tag(...args: unknown[]) {
  const w = window as Window & { dataLayer?: unknown[] };
  (w.dataLayer ??= []).push(arguments);
}

function disableTracking() {
  Object.assign(window, { ["ga-disable-" + id]: true });
  for (const name of ["_ga", "_ga_" + id.slice(2)]) {
    document.cookie = name + "=; Max-Age=0; Path=/";
  }
}

export function CookieSettings() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [choice, update] = useState<Choice>(null);
  const [ready, setReady] = useState(false);
  const lastPage = useRef("");
  const path = usePathname();
  useEffect(() => {
    if (!enabled) return;
    function sync() {
      const next = read();
      if (next !== "allow") {
        disableTracking();
        lastPage.current = "";
      }
      update(next);
    }
    sync();
    setReady(true);
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);
  useEffect(() => {
    if (!enabled || choice !== "allow" || lastPage.current === path) return;
    lastPage.current = path;
    Object.assign(window, { ["ga-disable-" + id]: false });
    if (!document.getElementById("seereen-ga")) {
      tag("consent", "default", {
        analytics_storage: "granted",
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
      });
      tag("js", new Date());
      tag("config", id, {
        send_page_view: false,
        cookie_domain: "none",
        allow_google_signals: false,
        allow_ad_personalization_signals: false,
        page_location: location.origin + path,
        page_referrer: "",
      });
      const script = document.createElement("script");
      script.id = "seereen-ga";
      script.async = true;
      script.src = "https://www.googletagmanager.com/gtag/js?id=" + id;
      document.head.append(script);
    }
    tag("event", "page_view", {
      page_location: location.origin + path,
      page_referrer: "",
      page_title: document.title,
    });
  }, [choice, path]);
  function choose(value: Exclude<Choice, null>) {
    try {
      localStorage.setItem(key, value);
    } catch {
      value = "decline";
    }
    if (value === "decline") {
      disableTracking();
      lastPage.current = "";
    }
    update(value);
    dialog.current?.close();
  }
  const prompt = (
    <>
      <h2>Cookie settings</h2>
      <p>
        {!enabled
          ? "Optional analytics are off. This site currently sets no analytics or advertising cookies."
          : "May we use Google Analytics cookies to measure page visits? You can change your choice at any time."}{" "}
        <Link href="/cookie-policy" onClick={() => dialog.current?.close()}>
          Read the cookie policy
        </Link>
      </p>
      {enabled && (
        <div className="flex flex-wrap gap-3">
          <button onClick={() => choose("decline")}>Decline analytics</button>
          <button onClick={() => choose("allow")}>Allow analytics</button>
        </div>
      )}
    </>
  );
  return (
    <>
      <button
        onClick={() => dialog.current?.showModal()}
        aria-haspopup="dialog"
      >
        Cookie settings
      </button>
      {ready && !choice && (
        <aside aria-label="Optional analytics" className="cookiePanel">
          {prompt}
        </aside>
      )}
      <dialog ref={dialog} aria-label="Cookie settings" className="cookiePanel">
        {prompt}
        {enabled && <p>Analytics are {choice === "allow" ? "on" : "off"}.</p>}
        <button onClick={() => dialog.current?.close()}>Close settings</button>
      </dialog>
    </>
  );
}
