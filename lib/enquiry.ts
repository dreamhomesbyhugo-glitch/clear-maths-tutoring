// Validation for the enquiry form. Runs on the server (authoritative) and
// its messages are reused by the browser form.

export const YEAR_OPTIONS = [
  "Year 9",
  "Year 10",
  "Year 11",
  "Year 12",
  "Year 13",
  "Other",
] as const;

export const FORMAT_OPTIONS = ["Online", "At home"] as const;

export type EnquiryInput = {
  parentName: string;
  email: string;
  phone: string;
  studentYear: string;
  lessonFormat: string;
  postcode: string;
  message: string;
  consent: boolean;
  // Honeypot: real visitors leave this empty.
  website: string;
};

export type Enquiry = Omit<EnquiryInput, "website" | "consent"> & {
  consent: true;
};

export type ValidationResult =
  | { ok: true; data: Enquiry }
  | { ok: false; errors: Partial<Record<keyof EnquiryInput, string>> }
  | { ok: "spam" };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const UK_PHONE = /^(?:\+44|0)\d{9,10}$/;
const POSTCODE = /^[A-Za-z]{1,2}\d[A-Za-z\d]?\s*\d[A-Za-z]{2}$/;

function text(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export function validateEnquiry(raw: unknown): ValidationResult {
  const body = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const input: EnquiryInput = {
    parentName: text(body.parentName, 100),
    email: text(body.email, 254),
    phone: text(body.phone, 20).replace(/\s+/g, ""),
    studentYear: text(body.studentYear, 20),
    lessonFormat: text(body.lessonFormat, 20),
    postcode: text(body.postcode, 10),
    message: text(body.message, 1000),
    consent: body.consent === true,
    website: text(body.website, 200),
  };

  // Honeypot filled in by a bot: the caller answers "success" but sends nothing.
  if (input.website.length > 0) {
    return { ok: "spam" };
  }

  const errors: Partial<Record<keyof EnquiryInput, string>> = {};

  if (input.parentName.length < 2) errors.parentName = "Enter the parent's name.";
  if (!EMAIL.test(input.email)) errors.email = "Enter an email address, such as name@example.com.";
  if (!UK_PHONE.test(input.phone)) errors.phone = "Enter a UK phone number, such as 07700 900123.";
  if (!(YEAR_OPTIONS as readonly string[]).includes(input.studentYear)) {
    errors.studentYear = "Choose the student's year or level.";
  }
  if (!(FORMAT_OPTIONS as readonly string[]).includes(input.lessonFormat)) {
    errors.lessonFormat = "Choose online or at home.";
  }
  if (input.postcode.length > 0 && !POSTCODE.test(input.postcode)) {
    errors.postcode = "Enter a valid UK postcode, or leave this blank.";
  }
  if (!input.consent) errors.consent = "Tick the box to agree to be contacted about this enquiry.";

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    data: {
      parentName: input.parentName,
      email: input.email,
      phone: input.phone,
      studentYear: input.studentYear,
      lessonFormat: input.lessonFormat,
      postcode: input.postcode,
      message: input.message,
      consent: true,
    },
  };
}
