export const email = "info.seereenai@gmail.com";
export const primaryPhone = "+919358383671";
export const phones = [
  { number: primaryPhone, label: "+91 93583 83671" },
  { number: "+917017530506", label: "+91 70175 30506" },
];

// Public submission identifier, distinct from the one-time activation link.
const formEndpoint =
  "https://formsubmit.co/ajax/5cee51b0278fc87e3bb2b32ccc5bfa37";

export async function sendInquiry(subject: string, data: FormData) {
  // The provider took 106 seconds to acknowledge a successful production request.
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 180_000);
  try {
    const response = await fetch(formEndpoint, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...Object.fromEntries(data),
        _subject: "Seereen AI | " + subject,
        _template: "table",
      }),
      signal: controller.signal,
    });
    if (!response.ok) {
      return response.status >= 500 || response.status === 408
        ? "unconfirmed"
        : "error";
    }
    const result = await response.json();
    // FormSubmit also returns HTTP 200 for an unconfirmed inbox.
    if (result.success === true || result.success === "true") return "sent";
    if (/activation|activate form/i.test(result.message)) return "activation";
    if (result.success === false || result.success === "false") return "error";
    return "unconfirmed";
  } catch {
    // A lost response cannot tell us whether mail was already forwarded.
    return "unconfirmed";
  } finally {
    clearTimeout(timeout);
  }
}
