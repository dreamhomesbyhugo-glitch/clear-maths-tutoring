"use client";

import { useId, useMemo, useState, type FormEvent, type ReactNode } from "react";
import {
  FORMATS,
  HOURLY_RATE_GBP,
  LESSON_LENGTH_MINUTES,
  LESSONS_PER_WEEK_OPTIONS,
  LEVELS,
  WEEK_OPTIONS,
  formatGBP,
  quote,
  type Format,
  type Level,
} from "@/lib/pricing";
import { FORMAT_OPTIONS, YEAR_OPTIONS, validateEnquiry, type EnquiryInput } from "@/lib/enquiry";
import Link from "next/link";

type FieldErrors = Partial<Record<keyof EnquiryInput, string>>;
type Status = "idle" | "sending" | "sent" | "error";
type AriaProps = { "aria-describedby"?: string; "aria-invalid"?: boolean };

const FORMAT_LABEL: Record<Format, string> = { online: "Online", home: "At home" };
const FIELD_ORDER: Array<keyof EnquiryInput> = [
  "parentName",
  "email",
  "phone",
  "studentYear",
  "lessonFormat",
  "postcode",
  "message",
  "consent",
];

export function EnquireSection() {
  const [level, setLevel] = useState<Level>("GCSE");
  const [lessonsPerWeek, setLessonsPerWeek] = useState<number>(1);
  const [weeks, setWeeks] = useState<number>(8);
  const [format, setFormat] = useState<Format>("online");
  const [lessonFormat, setLessonFormat] = useState<string>("");

  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [message, setMessage] = useState("");

  const estimate = useMemo(
    () => quote({ level, lessonsPerWeek, weeks, format }),
    [level, lessonsPerWeek, weeks, format],
  );

  const calcHeadingId = useId();
  const formHeadingId = useId();

  function bookWithChoices() {
    setLessonFormat(FORMAT_LABEL[format]);
    const first = document.getElementById("parentName");
    first?.focus();
    first?.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = {
      parentName: String(data.get("parentName") ?? ""),
      email: String(data.get("email") ?? ""),
      phone: String(data.get("phone") ?? ""),
      studentYear: String(data.get("studentYear") ?? ""),
      lessonFormat: String(data.get("lessonFormat") ?? ""),
      postcode: String(data.get("postcode") ?? ""),
      message: String(data.get("message") ?? ""),
      consent: data.get("consent") === "on",
      website: String(data.get("website") ?? ""),
    };

    const local = validateEnquiry(payload);
    if (local.ok === "spam") {
      setStatus("sent");
      return;
    }
    if (local.ok === false) {
      setErrors(local.errors);
      setStatus("error");
      setMessage("Please check the highlighted fields.");
      focusField(local.errors);
      return;
    }

    setErrors({});
    setStatus("sending");
    setMessage("");
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const body = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        message?: string;
        errors?: FieldErrors;
      };
      if (response.ok && body.ok) {
        setStatus("sent");
        form.reset();
        setLessonFormat("");
        return;
      }
      if (response.status === 422 && body.errors) {
        setErrors(body.errors);
        focusField(body.errors);
      }
      setStatus("error");
      setMessage(body.message ?? "Please check the highlighted fields, or call us on 07700 900 123.");
    } catch {
      setStatus("error");
      setMessage(
        "We could not reach the enquiry service. Check your connection, or call us on 07700 900 123.",
      );
    }
  }

  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:gap-12">
      <section aria-labelledby={calcHeadingId} className="card p-6 sm:p-8">
        <h3 id={calcHeadingId} className="text-2xl">
          Work out what a term costs
        </h3>
        <p className="mt-2 text-muted">
          Choose your options for an estimate. Each lesson is {LESSON_LENGTH_MINUTES} minutes.
        </p>

        <div className="mt-6 grid gap-6">
          <ChoiceGroup legend="Level" name="calc-level">
            {LEVELS.map((item) => (
              <Chip key={item} name="calc-level" value={item} checked={level === item} onChange={() => setLevel(item)}>
                {item} · {formatGBP(HOURLY_RATE_GBP[item])}/hr
              </Chip>
            ))}
          </ChoiceGroup>

          <ChoiceGroup legend="Lessons per week" name="calc-lessons">
            {LESSONS_PER_WEEK_OPTIONS.map((n) => (
              <Chip key={n} name="calc-lessons" value={String(n)} checked={lessonsPerWeek === n} onChange={() => setLessonsPerWeek(n)}>
                {n}
              </Chip>
            ))}
          </ChoiceGroup>

          <ChoiceGroup legend="Number of weeks" name="calc-weeks">
            {WEEK_OPTIONS.map((n) => (
              <Chip key={n} name="calc-weeks" value={String(n)} checked={weeks === n} onChange={() => setWeeks(n)}>
                {n}
              </Chip>
            ))}
          </ChoiceGroup>

          <ChoiceGroup legend="Lesson format" name="calc-format">
            {FORMATS.map((item) => (
              <Chip key={item} name="calc-format" value={item} checked={format === item} onChange={() => setFormat(item)}>
                {FORMAT_LABEL[item]}
              </Chip>
            ))}
          </ChoiceGroup>
        </div>

        <div className="estimate" aria-live="polite">
          <p className="text-sm text-muted">
            Estimate for {estimate.lessons} lessons over {weeks} weeks
          </p>
          <p className="estimate-total">{formatGBP(estimate.totalGBP)}</p>
          <p className="text-sm">
            After your free first lesson (a saving of {formatGBP(estimate.firstLessonSavingGBP)}). About{" "}
            {formatGBP(estimate.monthlyGBP)} a month at {lessonsPerWeek} lesson
            {lessonsPerWeek > 1 ? "s" : ""} a week.
          </p>
          <p className="mt-2 text-xs text-muted">
            Estimate only. Prices are per hour, and at-home lessons have no travel fee.
          </p>
        </div>

        <button type="button" className="btn btn-accent mt-6 w-full" onClick={bookWithChoices}>
          Book with these choices
        </button>
      </section>

      <section aria-labelledby={formHeadingId} className="card p-6 sm:p-8" id="enquiry-form">
        <h3 id={formHeadingId} className="text-2xl">
          Book your free first lesson
        </h3>
        <p className="mt-2 text-muted">
          Tell us about your child and we will be in touch within one working day. Or call us now on{" "}
          <a href="tel:+447700900123" className="font-semibold underline">
            07700 900 123
          </a>
          .
        </p>

        <form className="mt-6 grid gap-5" onSubmit={onSubmit} noValidate>
          <Field id="parentName" label="Parent's name" required error={errors.parentName}>
            {(aria) => (
              <input id="parentName" name="parentName" type="text" autoComplete="name" required {...aria} />
            )}
          </Field>

          <Field id="email" label="Email" required error={errors.email}>
            {(aria) => (
              <input id="email" name="email" type="email" autoComplete="email" inputMode="email" required {...aria} />
            )}
          </Field>

          <Field id="phone" label="Phone" required error={errors.phone} hint="UK number, for example 07700 900123">
            {(aria) => (
              <input id="phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" required {...aria} />
            )}
          </Field>

          <Field id="studentYear" label="Student's year or level" required error={errors.studentYear}>
            {(aria) => (
              <select id="studentYear" name="studentYear" defaultValue="" required {...aria}>
                <option value="" disabled>
                  Choose a year
                </option>
                {YEAR_OPTIONS.map((y) => (
                  <option key={y} value={y}>
                    {y}
                    {y === "Year 10" || y === "Year 11" ? " (GCSE)" : ""}
                    {y === "Year 12" || y === "Year 13" ? " (A-level)" : ""}
                  </option>
                ))}
              </select>
            )}
          </Field>

          <Field id="lessonFormat" label="Lesson format" required error={errors.lessonFormat}>
            {(aria) => (
              <select
                id="lessonFormat"
                name="lessonFormat"
                value={lessonFormat}
                onChange={(e) => setLessonFormat(e.target.value)}
                required
                {...aria}
              >
                <option value="" disabled>
                  Choose online or at home
                </option>
                {FORMAT_OPTIONS.map((f) => (
                  <option key={f} value={f}>
                    {f}
                  </option>
                ))}
              </select>
            )}
          </Field>

          <Field id="postcode" label="Postcode (optional)" error={errors.postcode} hint="Helps us check home-lesson areas">
            {(aria) => <input id="postcode" name="postcode" type="text" autoComplete="postal-code" {...aria} />}
          </Field>

          <Field id="message" label="Anything we should know? (optional)" error={errors.message}>
            {(aria) => <textarea id="message" name="message" rows={3} {...aria} />}
          </Field>

          {/* Honeypot: hidden from people, often filled in by bots. Must stay empty. */}
          <div className="hp" aria-hidden="true">
            <label htmlFor="website">Leave this field empty</label>
            <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
          </div>

          <div>
            <label className="consent">
              <input
                id="consent"
                name="consent"
                type="checkbox"
                required
                aria-invalid={errors.consent ? true : undefined}
                aria-describedby={errors.consent ? "consent-error" : undefined}
              />
              <span>
                I agree that Clear Maths Tutoring may contact me about this enquiry. Read our{" "}
                <Link href="/privacy" className="underline">
                  privacy policy
                </Link>
                .
              </span>
            </label>
            {errors.consent && (
              <p id="consent-error" className="field-error">
                {errors.consent}
              </p>
            )}
          </div>

          <button type="submit" className="btn btn-primary w-full" disabled={status === "sending"}>
            {status === "sending" ? "Sending…" : "Send my enquiry"}
          </button>

          <div role="status" aria-live="polite">
            {status === "sent" && (
              <p className="notice-ok">
                Thank you. Your enquiry has been sent, and we will be in touch within one working day.
              </p>
            )}
            {status === "error" && message && <p className="notice-error">{message}</p>}
          </div>
        </form>
      </section>
    </div>
  );
}

function focusField(errors: FieldErrors) {
  const key = FIELD_ORDER.find((k) => errors[k]);
  if (!key) return;
  const element = document.getElementById(key === "consent" ? "consent" : String(key));
  element?.focus();
}

function ChoiceGroup({ legend, name, children }: { legend: string; name: string; children: ReactNode }) {
  return (
    <fieldset className="min-w-0" data-group={name}>
      <legend className="field-label mb-2">{legend}</legend>
      <div className="chip-row">{children}</div>
    </fieldset>
  );
}

function Chip({
  name,
  value,
  checked,
  onChange,
  children,
}: {
  name: string;
  value: string;
  checked: boolean;
  onChange: () => void;
  children: ReactNode;
}) {
  return (
    <label className="chip">
      <input type="radio" name={name} value={value} checked={checked} onChange={onChange} />
      <span>{children}</span>
    </label>
  );
}

function Field({
  id,
  label,
  required,
  error,
  hint,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: (aria: AriaProps) => ReactNode;
}) {
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  const describedBy = [hint ? hintId : "", error ? errorId : ""].filter(Boolean).join(" ") || undefined;
  const aria: AriaProps = { "aria-describedby": describedBy, "aria-invalid": error ? true : undefined };
  return (
    <div className="field">
      <label htmlFor={id} className="field-label">
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>
      {hint && (
        <p id={hintId} className="field-hint">
          {hint}
        </p>
      )}
      {children(aria)}
      {error && (
        <p id={errorId} className="field-error">
          {error}
        </p>
      )}
    </div>
  );
}
