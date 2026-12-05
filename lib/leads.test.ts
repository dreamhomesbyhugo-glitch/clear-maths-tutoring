import { describe, expect, it, vi } from "vitest";
import { deliverLead, leadEmailText, type DeliveryConfig } from "@/lib/leads";
import type { Enquiry } from "@/lib/enquiry";

const lead: Enquiry = {
  parentName: "Helen Mitchell",
  email: "helen@example.com",
  phone: "07700900123",
  studentYear: "Year 11",
  lessonFormat: "Online",
  postcode: "",
  message: "Please call after 6pm.",
  consent: true,
};

const config: DeliveryConfig = {
  resendApiKey: "re_test_key",
  inboxEmail: "inbox@example.com",
  fromEmail: "Clear Maths Tutoring <onboarding@resend.dev>",
  captureUrl: "https://capture.example/api/capture/test",
};

function fakeFetch(statuses: Record<string, number>) {
  return vi.fn(async (url: string | URL | Request) => {
    const key = String(url);
    const status = statuses[key] ?? 200;
    return new Response("{}", { status });
  });
}

type Call = [string, RequestInit];
function callsOf(fetchMock: ReturnType<typeof fakeFetch>): Call[] {
  return fetchMock.mock.calls as unknown as Call[];
}

describe("deliverLead", () => {
  it("reports success only when both destinations accept the lead", async () => {
    const fetchMock = fakeFetch({});
    const result = await deliverLead(lead, config, "2026-12-05T10:00:00.000Z", fetchMock as unknown as typeof fetch);
    expect(result).toEqual({ ok: true });
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("reports the capture endpoint as failed when it returns an error", async () => {
    const fetchMock = fakeFetch({ [config.captureUrl]: 500 });
    const result = await deliverLead(lead, config, "2026-12-05T10:00:00.000Z", fetchMock as unknown as typeof fetch);
    expect(result).toEqual({ ok: false, failed: ["capture"] });
  });

  it("reports the inbox as failed when it is not configured, and still tries the capture endpoint", async () => {
    const fetchMock = fakeFetch({});
    const result = await deliverLead(
      lead,
      { ...config, resendApiKey: undefined },
      "2026-12-05T10:00:00.000Z",
      fetchMock as unknown as typeof fetch,
    );
    expect(result).toEqual({ ok: false, failed: ["inbox"] });
    const urls = callsOf(fetchMock).map((call) => call[0]);
    expect(urls).toEqual([config.captureUrl]);
  });

  it("sends the inbox email with reply-to set to the parent", async () => {
    const fetchMock = fakeFetch({});
    await deliverLead(lead, config, "2026-12-05T10:00:00.000Z", fetchMock as unknown as typeof fetch);
    const resendCall = callsOf(fetchMock).find((call) => call[0] === "https://api.resend.com/emails");
    expect(resendCall).toBeDefined();
    const body = JSON.parse(String(resendCall?.[1].body));
    expect(body.to).toEqual([config.inboxEmail]);
    expect(body.reply_to).toBe(lead.email);
    expect(body.subject).toBe("New enquiry: Year 11 (Online)");
  });

  it("includes the lead and a source tag in the capture payload", async () => {
    const fetchMock = fakeFetch({});
    await deliverLead(lead, config, "2026-12-05T10:00:00.000Z", fetchMock as unknown as typeof fetch);
    const captureCall = callsOf(fetchMock).find((call) => call[0] === config.captureUrl);
    const body = JSON.parse(String(captureCall?.[1].body));
    expect(body.email).toBe(lead.email);
    expect(body.submittedAt).toBe("2026-12-05T10:00:00.000Z");
    expect(body.source).toBe("clear-maths-website");
  });
});

describe("leadEmailText", () => {
  it("lists each field on its own line and shows defaults for blanks", () => {
    const text = leadEmailText(lead, "2026-12-05T10:00:00.000Z");
    expect(text).toContain("Phone: 07700900123");
    expect(text).toContain("Postcode: not given");
    expect(text).toContain("Please call after 6pm.");
    expect(text).not.toContain("undefined");
  });
});
