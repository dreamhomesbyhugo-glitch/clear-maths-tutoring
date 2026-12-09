import { describe, expect, it } from "vitest";
import { formatGBP, quote } from "@/lib/pricing";

describe("quote", () => {
  it("prices a GCSE block and deducts the free first lesson", () => {
    const result = quote({ level: "GCSE", lessonsPerWeek: 1, weeks: 8, format: "online" });
    expect(result.lessons).toBe(8);
    expect(result.firstLessonSavingGBP).toBe(28);
    expect(result.totalGBP).toBe(8 * 28 - 28);
    expect(result.monthlyGBP).toBe(4 * 28);
    expect(result.billableLessons).toBe(7);
  });

  it("prices an A-level block at three lessons a week over 12 weeks", () => {
    const result = quote({ level: "A-level", lessonsPerWeek: 3, weeks: 12, format: "home" });
    expect(result.lessons).toBe(36);
    expect(result.totalGBP).toBe(36 * 35 - 35);
    expect(result.monthlyGBP).toBe(3 * 4 * 35);
  });

  it("charges the same for online and at-home lessons", () => {
    const online = quote({ level: "GCSE", lessonsPerWeek: 2, weeks: 4, format: "online" });
    const home = quote({ level: "GCSE", lessonsPerWeek: 2, weeks: 4, format: "home" });
    expect(home).toEqual(online);
  });

  it("rejects zero, negative or fractional lesson counts", () => {
    expect(() => quote({ level: "GCSE", lessonsPerWeek: 0, weeks: 4, format: "online" })).toThrow(RangeError);
    expect(() => quote({ level: "GCSE", lessonsPerWeek: 1.5, weeks: 4, format: "online" })).toThrow(RangeError);
    expect(() => quote({ level: "GCSE", lessonsPerWeek: 1, weeks: -2, format: "online" })).toThrow(RangeError);
  });
});

describe("formatGBP", () => {
  it("formats pounds without pence", () => {
    expect(formatGBP(245)).toBe("£245");
  });
});
