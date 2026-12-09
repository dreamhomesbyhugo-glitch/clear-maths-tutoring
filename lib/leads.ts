// Delivers each enquiry to BOTH destinations: the client inbox (via Resend)
// and the test capture endpoint. A lead counts as delivered only when both succeed.

import type { Enquiry } from "@/lib/enquiry";

// Test capture endpoint from the brief. Override with LEAD_CAPTURE_URL if it changes.
export const DEFAULT_CAPTURE_URL = "https://aiinnercircle.academy/api/capture/a2251690";

export type DeliveryConfig = {
  resendApiKey: string | undefined;
  inboxEmail: string | undefined;
  fromEmail: string;
  captureUrl: string;
};

export type DeliveryResult =
  | { ok: true }
  | { ok: false; failed: Array<"inbox" | "capture"> };

export function deliveryConfigFromEnv(env: NodeJS.ProcessEnv = process.env): DeliveryConfig {
  return {
    resendApiKey: env.RESEND_API_KEY,
    inboxEmail: env.LEAD_INBOX_EMAIL,
    fromEmail: env.LEAD_FROM_EMAIL ?? "Clear Maths Tutoring <onboarding@resend.dev>",
    captureUrl: env.LEAD_CAPTURE_URL ?? DEFAULT_CAPTURE_URL,
  };
}

export function leadEmailText(lead: Enquiry, submittedAt: string): string {
  return [
    "New enquiry from the Clear Maths Tutoring website",
    "",
    `Submitted: ${submittedAt}`,
    `Parent's name: ${lead.parentName}`,
    `Email: ${lead.email}`,
    `Phone: ${lead.phone}`,
    `Student's year or level: ${lead.studentYear}`,
    `Lesson format: ${lead.lessonFormat}`,
    `Postcode: ${lead.postcode || "not given"}`,
    "",
    "Message:",
    lead.message || "(none)",
    "",
    "Consent to be contacted: yes",
  ].join("\n");
}

async function sendToInbox(
  lead: Enquiry,
  submittedAt: string,
  config: DeliveryConfig,
  fetchImpl: typeof fetch,
): Promise<boolean> {
  if (!config.resendApiKey || !config.inboxEmail) {
    console.error("Lead delivery: inbox not configured (RESEND_API_KEY or LEAD_INBOX_EMAIL missing)");
    return false;
  }
  const response = await fetchImpl("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.resendApiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: config.fromEmail,
      to: [config.inboxEmail],
      reply_to: lead.email,
      subject: `New enquiry: ${lead.studentYear} (${lead.lessonFormat})`,
      text: leadEmailText(lead, submittedAt),
    }),
  });
  if (!response.ok) {
    console.error(`Lead delivery: inbox send failed with status ${response.status}`);
  }
  return response.ok;
}

async function sendToCapture(
  lead: Enquiry,
  submittedAt: string,
  config: DeliveryConfig,
  fetchImpl: typeof fetch,
): Promise<boolean> {
  const response = await fetchImpl(config.captureUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...lead, submittedAt, source: "clear-maths-website" }),
  });
  if (!response.ok) {
    console.error(`Lead delivery: capture send failed with status ${response.status}`);
  }
  return response.ok;
}

export async function deliverLead(
  lead: Enquiry,
  config: DeliveryConfig,
  submittedAt: string = new Date().toISOString(),
  fetchImpl: typeof fetch = fetch,
): Promise<DeliveryResult> {
  const [inbox, capture] = await Promise.allSettled([
    sendToInbox(lead, submittedAt, config, fetchImpl),
    sendToCapture(lead, submittedAt, config, fetchImpl),
  ]);
  const failed: Array<"inbox" | "capture"> = [];
  if (inbox.status === "rejected" || inbox.value === false) failed.push("inbox");
  if (capture.status === "rejected" || capture.value === false) failed.push("capture");
  return failed.length === 0 ? { ok: true } : { ok: false, failed };
}
