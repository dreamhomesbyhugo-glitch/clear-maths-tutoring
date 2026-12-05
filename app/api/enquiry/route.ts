import { validateEnquiry } from "@/lib/enquiry";
import { deliverLead, deliveryConfigFromEnv } from "@/lib/leads";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, message: "The enquiry could not be read. Please try again." }, { status: 400 });
  }

  const result = validateEnquiry(body);

  // Bots that fill the hidden field get a success response and no delivery.
  if (result.ok === "spam") {
    return Response.json({ ok: true });
  }
  if (result.ok === false) {
    return Response.json({ ok: false, errors: result.errors }, { status: 422 });
  }

  const delivery = await deliverLead(result.data, deliveryConfigFromEnv());
  if (!delivery.ok) {
    return Response.json(
      {
        ok: false,
        message:
          "We could not send your enquiry just now. Please call us on 07700 900123 and we will take the details by phone.",
      },
      { status: 502 },
    );
  }

  return Response.json({ ok: true });
}
