import { describe, expect, it } from "vitest";
import { validateEnquiry } from "@/lib/enquiry";

const valid = {
  parentName: "Helen Mitchell",
  email: "helen@example.com",
  phone: "07700 900 123",
  studentYear: "Year 11",
  lessonFormat: "Online",
  postcode: "",
  message: "",
  consent: true,
  website: "",
};

describe("validateEnquiry", () => {
  it("accepts a complete enquiry and normalises the phone number", () => {
    const result = validateEnquiry(valid);
    expect(result.ok).toBe(true);
    if (result.ok === true) {
      expect(result.data.phone).toBe("07700900123");
      expect(result.data.consent).toBe(true);
    }
  });

  it("accepts a +44 number", () => {
    expect(validateEnquiry({ ...valid, phone: "+44 7700 900123" }).ok).toBe(true);
  });

  it("treats a filled honeypot as spam, not as a lead", () => {
    expect(validateEnquiry({ ...valid, website: "http://spam.example" })).toEqual({ ok: "spam" });
  });

  it("requires consent", () => {
    const result = validateEnquiry({ ...valid, consent: false });
    expect(result.ok).toBe(false);
    if (result.ok === false) expect(result.errors.consent).toBeTruthy();
  });

  it("rejects a non-UK phone number", () => {
    const result = validateEnquiry({ ...valid, phone: "12345" });
    expect(result.ok).toBe(false);
    if (result.ok === false) expect(result.errors.phone).toBeTruthy();
  });

  it("rejects a student year that is not on the list", () => {
    const result = validateEnquiry({ ...valid, studentYear: "Year 14" });
    expect(result.ok).toBe(false);
    if (result.ok === false) expect(result.errors.studentYear).toBeTruthy();
  });

  it("rejects a malformed email", () => {
    const result = validateEnquiry({ ...valid, email: "helen@" });
    expect(result.ok).toBe(false);
  });

  it("makes the postcode optional but checks it when given", () => {
    expect(validateEnquiry({ ...valid, postcode: "" }).ok).toBe(true);
    expect(validateEnquiry({ ...valid, postcode: "NE1 1AA" }).ok).toBe(true);
    expect(validateEnquiry({ ...valid, postcode: "not a postcode" }).ok).toBe(false);
  });

  it("returns errors for non-object input rather than throwing", () => {
    const result = validateEnquiry("nonsense");
    expect(result.ok).toBe(false);
  });
});
