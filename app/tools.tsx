"use client";
import Link from "next/link";
import { useState } from "react";
import { services } from "./data";
const email = "info.seereenai@gmail.com";
const phone = "+919358383671";
function Assessment() {
  const [type, set] = useState(0),
    [hours, h] = useState("80"),
    [rate, r] = useState("35"),
    [share, s] = useState(40);
  const saved = (Number(hours) * share) / 100;
  return (
    <div className="tool">
      <label>
        Where does your team spend time?
        <select onChange={(e) => set(e.target.selectedIndex)}>
          <option>Customer requests</option>
          <option>Invoices and order entry</option>
          <option>Reporting and analysis</option>
        </select>
      </label>
      <p>
        {
          [
            "Pilot an assistant that groups enquiries and drafts replies for review.",
            "Test extraction on previous orders and flag mismatches before data entry.",
            "Start with a weekly report built from one trusted source.",
          ][type]
        }
      </p>
      <label>
        Team hours per month
        <input
          type="number"
          min="0"
          value={hours}
          onChange={(e) => h(e.target.value)}
        />
      </label>
      <label>
        Hourly cost in USD
        <input
          type="number"
          min="0"
          value={rate}
          onChange={(e) => r(e.target.value)}
        />
      </label>
      <label>
        Assumed time reduction · {share}%
        <input
          type="range"
          min="0"
          max="95"
          step="5"
          value={share}
          onChange={(e) => s(+e.target.value)}
        />
      </label>
      <p className="result" aria-live="polite">
        {hours && rate && +hours >= 0 && +rate >= 0 ? (
          <>
            About {saved.toFixed(1)} hours per month ·{" "}
            {Math.round(saved * Number(rate)).toLocaleString("en-US", {
              style: "currency",
              currency: "USD",
              maximumFractionDigits: 0,
            })}{" "}
            in time value before implementation and running costs.
          </>
        ) : (
          "Enter non-negative values for hours and hourly cost."
        )}
      </p>
      <Link className="pill" href="/contact">
        Discuss a Pilot ↗
      </Link>
    </div>
  );
}
function Lab() {
  const [sample, set] = useState(
      "I was charged twice. Can you refund my second payment?",
    ),
    [answer, show] = useState("");
  function run() {
    const hits = [
      ["Billing", "refund|charg(e|ed)|invoice"],
      ["Account access", "password|log ?in|sign ?in"],
      ["Sales", "price|quote|demo"],
    ]
      .map(([team, pattern]) => [
        team,
        sample.match(new RegExp(pattern, "i"))?.[0],
      ])
      .filter((x) => x[1]);
    show(
      hits.length === 1
        ? "Route to " +
            hits[0][0] +
            " · Matched “" +
            hits[0][1] +
            "”. A team member reviews the request before taking action."
        : hits.length
          ? "Manual review · Multiple teams matched."
          : "Manual review · No matching terms.",
    );
  }
  return (
    <div className="tool">
      <h3>Support routing</h3>
      <p>
        Rules-based demonstration. Try a refund, password or pricing request.
        Use fictional data only.
      </p>
      <textarea
        aria-label="Sample support request"
        value={sample}
        onChange={(e) => {
          set(e.target.value);
          show("");
        }}
      />
      <button className="pill" disabled={!sample.trim()} onClick={run}>
        Route request →
      </button>
      <p aria-live="polite">{answer}</p>
      <Link href="/project" className="accent">
        Start a Project ↗
      </Link>
    </div>
  );
}
export default function Tools({ page }: { page: string }) {
  const [index, set] = useState(0),
    [scope, size] = useState(0),
    [body, draft] = useState(""),
    [copied, copy] = useState(false);
  if (page === "labs") return <Lab />;
  if (page === "assessment") return <Assessment />;
  const project = page === "project",
    careers = page === "careers";
  const subject = project
    ? "Project enquiry"
    : careers
      ? "Careers enquiry"
      : "Free consultation request";
  const base = [10, 15, 5, 5, 10, 8][index] * [1, 2, 4][scope];
  return (
    <>
      <form
        onChange={() => {
          draft("");
          copy(false);
        }}
        onSubmit={(e) => {
          e.preventDefault();
          draft(
            Array.from(new FormData(e.currentTarget).entries())
              .map(([k, v]) => k + ": " + v)
              .join("\n"),
          );
        }}
      >
        {project && (
          <>
            <label>
              Service
              <select
                name="Service"
                onChange={(e) => set(e.target.selectedIndex)}
              >
                {services.map((s) => (
                  <option key={s[0]}>{s[0]}</option>
                ))}
              </select>
            </label>
            <label>
              Scope
              <select
                name="Scope"
                onChange={(e) => size(e.target.selectedIndex)}
              >
                <option>Single workflow or prototype</option>
                <option>Production rollout for one team</option>
                <option>Multiple teams and systems</option>
              </select>
            </label>
            <p className="result">
              Illustrative estimate · ${base}k – ${base * 2}k USD
              <br />
              Final pricing depends on integrations, data and delivery
              requirements.
            </p>
          </>
        )}
        <label>
          Name
          <input required name="Name" autoComplete="name" maxLength={100} />
        </label>
        <label>
          Email
          <input
            required
            type="email"
            name="Email"
            autoComplete="email"
            maxLength={150}
          />
        </label>
        {!project && !careers && (
          <label>
            Preferred time and time zone
            <input
              required
              name="Availability"
              maxLength={120}
              placeholder="Tuesday afternoon, IST"
            />
          </label>
        )}
        <label>
          {careers
            ? "Introduction and portfolio link"
            : "What would you like to build or improve?"}
          <textarea required name="Message" maxLength={750} />
        </label>
        <button className="pill">Prepare Email →</button>
        {body && (
          <>
            <p className="result">{body}</p>
            <p>
              Send this draft in your email app or copy it and send it to{" "}
              {email}.
            </p>
            <div className="actions">
              <a
                className="pill"
                href={
                  "mailto:" +
                  email +
                  "?subject=" +
                  encodeURIComponent(subject) +
                  "&body=" +
                  encodeURIComponent(body)
                }
              >
                Open Email App ↗
              </a>
              <button
                type="button"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(body);
                    copy(true);
                  } catch {
                    window.prompt("Copy your message", body);
                  }
                }}
              >
                {copied ? "Copied" : "Copy message"}
              </button>
            </div>
          </>
        )}
      </form>
      <div className="flex flex-wrap gap-6 accent">
        <a href={"mailto:" + email}>{email}</a>
        <a href={"tel:" + phone}>+91 93583 83671</a>
      </div>
    </>
  );
}
