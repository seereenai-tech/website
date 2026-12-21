"use client";
import Link from "next/link";
import { useState } from "react";
import { services } from "./data";
import { sendInquiry } from "./contact-details";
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
export function Lab({ standalone = false }: { standalone?: boolean } = {}) {
  const [sample, set] = useState(
      "I was charged twice. Can you refund my second payment?",
    ),
    [answer, show] = useState("");
  function run() {
    const hits = [
      ["Billing", "refund|charg(e|ed)|invoice"],
      ["Account access", "password|log ?in|sign ?in"],
      ["Sales", "pric(e|ing)|quote|demo"],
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
      {standalone ? (
        <h2 className="rowTitle">Support routing</h2>
      ) : (
        <h3>Support routing</h3>
      )}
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
    [status, setStatus] = useState<
      | "idle"
      | "sending"
      | "waiting"
      | "sent"
      | "error"
      | "activation"
      | "unconfirmed"
    >("idle");
  if (page === "labs") return <Lab standalone />;
  if (page === "assessment") return <Assessment />;
  const project = page === "project",
    careers = page === "careers";
  const subject = project
    ? "Project enquiry"
    : careers
      ? "Careers enquiry"
      : "Free consultation request";
  const base = [10, 15, 5, 5, 10, 8][index] * [1, 2, 4][scope];
  const pending = status === "sending" || status === "waiting";
  return (
    <form
      method="post"
      onChange={() => setStatus("idle")}
      onSubmit={async (event) => {
        event.preventDefault();
        if (pending || status === "unconfirmed") return;
        const form = event.currentTarget;
        if (!form.reportValidity()) return;
        const data = new FormData(form);
        if (project)
          data.set(
            "Illustrative estimate",
            "$" + base + "k to $" + base * 2 + "k USD",
          );
        setStatus("sending");
        const slow = window.setTimeout(() => setStatus("waiting"), 8000);
        const result = await sendInquiry(subject, data);
        window.clearTimeout(slow);
        if (result === "sent") {
          form.reset();
          set(0);
          size(0);
        }
        setStatus(result);
      }}
    >
      <fieldset
        className="inquiryFields"
        disabled={pending}
        aria-busy={pending}
      >
        <input
          type="text"
          name="_honey"
          style={{ display: "none" }}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
        />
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
          Name (optional)
          <input name="Name" autoComplete="name" maxLength={100} />
        </label>
        <label>
          Email
          <input
            required
            type="email"
            name="email"
            autoComplete="email"
            maxLength={150}
          />
        </label>
        {!project && !careers && (
          <label>
            Preferred time and time zone (optional)
            <input
              name="Availability"
              maxLength={120}
              placeholder="Tuesday afternoon, IST"
            />
          </label>
        )}
        <label>
          {careers
            ? "Introduction (portfolio link optional)"
            : "What would you like to build or improve?"}
          <textarea required name="Message" maxLength={750} />
        </label>
        <div className="formPrivacy">
          <p>
            Leave out passwords, payment details and confidential records.{" "}
            <Link href="/privacy-policy" target="_blank" rel="noopener">
              Privacy policy (opens in a new tab)
            </Link>
          </p>
          <label>
            <input
              required
              type="checkbox"
              name="Consent"
              value="Agreed to FormSubmit delivery and Seereen AI processing for this enquiry"
            />
            I agree to send my details through FormSubmit so Seereen AI can
            handle this request.
          </label>
        </div>
        <button
          type="submit"
          disabled={status === "unconfirmed"}
          className="pill disabled:opacity-60"
        >
          {status === "waiting"
            ? "Awaiting confirmation…"
            : status === "sending"
              ? "Sending…"
              : project
                ? "Submit project"
                : careers
                  ? "Send careers enquiry"
                  : "Request consultation"}
        </button>
      </fieldset>
      <div role="status" className="empty:hidden">
        {status === "waiting" &&
          "We’re still waiting for confirmation. Please leave this page open. You don’t need to submit again."}
        {status === "sent" &&
          "Thank you. Your submission was sent to Seereen AI."}
        {status === "activation" &&
          "This form is awaiting activation. Please contact us using the footer links."}
        {status === "error" &&
          "The delivery service rejected this request. Please check your details or contact us using the footer links."}
        {status === "unconfirmed" && (
          <>
            Your message may have reached us, but we didn’t receive
            confirmation. Please avoid sending it twice. You can{" "}
            <a className="accent underline" href="#business">
              contact us directly
            </a>{" "}
            to check.
          </>
        )}
      </div>
    </form>
  );
}
