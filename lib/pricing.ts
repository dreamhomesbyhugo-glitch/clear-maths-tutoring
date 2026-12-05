// Single source of truth for prices and the quote calculator.
// Prices are proposed (demonstration business). Change them here only.

export const LEVELS = ["GCSE", "A-level"] as const;
export type Level = (typeof LEVELS)[number];

export const FORMATS = ["online", "home"] as const;
export type Format = (typeof FORMATS)[number];

export const HOURLY_RATE_GBP: Record<Level, number> = {
  GCSE: 35,
  "A-level": 40,
};

export const FIRST_LESSON_FREE = true;
export const LESSON_LENGTH_MINUTES = 60;
export const LESSONS_PER_WEEK_OPTIONS = [1, 2, 3] as const;
export const WEEK_OPTIONS = [4, 8, 12] as const;

export type QuoteInput = {
  level: Level;
  lessonsPerWeek: number;
  weeks: number;
  format: Format;
};

export type Quote = {
  lessons: number;
  billableLessons: number;
  totalGBP: number;
  monthlyGBP: number;
  firstLessonSavingGBP: number;
};

/**
 * Estimate the cost of a block of lessons.
 * - One hour per lesson at the level's hourly rate.
 * - The first lesson is free, so it is deducted from the total.
 * - Home and online lessons cost the same (no travel fee, see PRD).
 * - "monthly" is an approximation: 4 weeks per month.
 */
export function quote(input: QuoteInput): Quote {
  if (!Number.isInteger(input.lessonsPerWeek) || input.lessonsPerWeek < 1) {
    throw new RangeError("lessonsPerWeek must be a positive whole number");
  }
  if (!Number.isInteger(input.weeks) || input.weeks < 1) {
    throw new RangeError("weeks must be a positive whole number");
  }
  const rate = HOURLY_RATE_GBP[input.level];
  const lessons = input.lessonsPerWeek * input.weeks;
  const firstLessonSavingGBP = FIRST_LESSON_FREE ? rate : 0;
  const gross = lessons * rate;
  const totalGBP = gross - firstLessonSavingGBP;
  const monthlyGBP = input.lessonsPerWeek * 4 * rate;
  return {
    lessons,
    billableLessons: lessons - (FIRST_LESSON_FREE ? 1 : 0),
    totalGBP,
    monthlyGBP,
    firstLessonSavingGBP,
  };
}

export function formatGBP(amount: number): string {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    maximumFractionDigits: 0,
  }).format(amount);
}
