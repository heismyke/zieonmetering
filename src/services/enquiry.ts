// Sends partnership and contact enquiries.
//
// Integration: set VITE_ENQUIRY_ENDPOINT to an HTTPS URL that accepts
//   POST application/json  { kind, fields: { name: value, ... }, page, sentAt }
// and answers 2xx when the enquiry is stored or emailed. Any other answer is
// shown to the visitor as a failure. Without an endpoint, nothing is sent and
// the form says so (it never pretends a message was delivered).

export type EnquiryKind = "partnership" | "contact" | "product";

export interface Enquiry {
  kind: EnquiryKind;
  fields: Record<string, string>;
}

export type EnquiryResult = { ok: true } | { ok: false; reason: "not-configured" | "failed"; message: string };

const ENDPOINT = (import.meta.env.VITE_ENQUIRY_ENDPOINT as string | undefined)?.trim() || "";

export const enquiriesEnabled = ENDPOINT !== "";

export async function sendEnquiry(e: Enquiry): Promise<EnquiryResult> {
  if (!ENDPOINT) {
    return {
      ok: false,
      reason: "not-configured",
      message: "Online enquiries aren't connected yet, so this message was not sent.",
    };
  }
  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...e, page: window.location.pathname, sentAt: new Date().toISOString() }),
    });
    if (res.ok) return { ok: true };
    return { ok: false, reason: "failed", message: "We couldn't send your message. Please try again in a moment." };
  } catch {
    return { ok: false, reason: "failed", message: "We couldn't reach our server. Check your connection and try again." };
  }
}
