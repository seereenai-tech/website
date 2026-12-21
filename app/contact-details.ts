export const email = "info.seereenai@gmail.com";
export const primaryPhone = "+919358383671";
export const phones = [
  { number: primaryPhone, label: "+91 93583 83671" },
  { number: "+917017530506", label: "+91 70175 30506" },
];

export async function sendInquiry(subject: string, data: FormData) {
  try {
    const response = await fetch("https://formsubmit.co/ajax/" + email, {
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
      signal: AbortSignal.timeout(20000),
    });
    if (!response.ok) return "error";
    const result = await response.json();
    // FormSubmit also returns HTTP 200 for an unconfirmed inbox.
    if (result.success === true || result.success === "true") return "sent";
    return /activation|activate form/i.test(result.message)
      ? "activation"
      : "error";
  } catch {
    return "error";
  }
}
