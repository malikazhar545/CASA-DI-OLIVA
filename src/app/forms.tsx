import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { Link, useSearchParams } from "react-router";
import { banquet, dateSlots, hours, paths, serviceStyles, site } from "./content";
import { Icon, Photo } from "./ui";

type Field = {
  name: string;
  label: string;
  kind?: "text" | "email" | "tel" | "number" | "date" | "select" | "textarea" | "checkbox";
  required?: boolean;
  options?: string[];
  wide?: boolean;
  autoComplete?: string;
  min?: number;
  help?: string;
};
type Values = Record<string, string>;
type Errors = Record<string, string>;
type Status = "idle" | "pending" | "error" | "success";
const name: Field = { name: "name", label: "Full name", required: true, autoComplete: "name" };
const email: Field = {
  name: "email",
  label: "Email address",
  kind: "email",
  required: true,
  autoComplete: "email",
};
const phone: Field = { name: "phone", label: "Phone number", kind: "tel", autoComplete: "tel" };
const date: Field = { name: "date", label: "Preferred date", kind: "date", required: true };
const guests: Field = {
  name: "guests",
  label: "Estimated guests",
  kind: "number",
  min: 1,
  required: true,
};
const message: Field = { name: "message", label: "Message", kind: "textarea", wide: true };
const fields = {
  banquet: [
    name,
    email,
    { ...phone, required: true },
    {
      name: "type",
      label: "Event type",
      kind: "select",
      options: banquet.eventTypes,
      required: true,
    },
    date,
    guests,
    {
      name: "budget",
      label: `Estimated budget (${site.currency.symbol}, ${site.currency.confirmed ? "configured currency" : "sample currency"})`,
      min: 0,
      kind: "number",
      wide: true,
    },
    message,
    {
      name: "privacy",
      label: "I understand this demo does not send or store my inquiry.",
      kind: "checkbox",
      wide: true,
      required: true,
    },
  ],
  catering: [
    name,
    email,
    { ...phone, required: true },
    { ...date, label: "Event date" },
    { name: "location", label: "Event location or postcode", required: true },
    guests,
    {
      name: "style",
      label: "Preferred service style",
      kind: "select",
      options: serviceStyles,
      required: true,
      wide: true,
    },
    { name: "dietary", label: "Dietary requests", kind: "textarea", wide: true },
    message,
  ],
  contact: [
    name,
    email,
    phone,
    { name: "subject", label: "Subject", required: true },
    { ...message, required: true },
  ],
} satisfies Record<string, Field[]>;

function today() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: site.timezone || undefined,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const get = (type: string) => parts.find((part) => part.type === type)?.value;
  return `${get("year")}-${get("month")}-${get("day")}`;
}
function validate(schema: Field[], values: Values) {
  const issues: Errors = {};
  schema.forEach((field) => {
    const value = values[field.name]?.trim() || "";
    if (field.required && !value)
      issues[field.name] =
        field.kind === "checkbox"
          ? "Please acknowledge the demo privacy notice."
          : `Enter or select ${field.label.toLowerCase()}.`;
    else if (value && field.kind === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
      issues[field.name] = "Enter an email address like name@example.com.";
    else if (
      value &&
      field.kind === "tel" &&
      (!/^[+\d().\s-]+$/.test(value) || value.replace(/\D/g, "").length < 7)
    )
      issues[field.name] = "Enter a valid phone number.";
    else if (value && field.kind === "date") {
      const parsed = new Date(`${value}T12:00:00Z`);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== value)
        issues[field.name] = "Enter a valid calendar date.";
      else if (value < today()) issues[field.name] = "Choose today or a future date.";
    }
    else if (value && field.kind === "select" && !field.options?.includes(value))
      issues[field.name] = "Select one of the available options.";
    else if (
      value &&
      field.kind === "number" &&
      (!Number.isSafeInteger(Number(value)) || Number(value) < (field.min ?? 1))
    )
      issues[field.name] = `Enter a whole number of ${field.min ?? 1} or more.`;
  });
  return issues;
}
export function FormField({
  field,
  prefix,
  value,
  error,
  onChange,
  disabled = false,
}: {
  field: Field;
  prefix: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}) {
  const id = `${prefix}-${field.name}`;
  const attrs = {
    id,
    name: field.name,
    required: field.required,
    disabled,
    "aria-invalid": !!error || undefined,
    "aria-describedby":
      [field.help && `${id}-help`, error && `${id}-error`].filter(Boolean).join(" ") || undefined,
  };
  return (
    <div className={`field ${field.wide ? "field--wide" : ""}`}>
      {field.kind === "checkbox" ? (
        <label className="checkbox-label">
          <input
            {...attrs}
            type="checkbox"
            checked={!!value}
            onChange={(event) => onChange(event.target.checked ? "yes" : "")}
          />
          {field.label} <span aria-hidden="true">*</span>
        </label>
      ) : (
        <>
          <label htmlFor={id}>
            {field.label}{" "}
            {field.required ? <span aria-hidden="true">*</span> : <small>(optional)</small>}
          </label>
          {field.kind === "textarea" ? (
            <textarea
              {...attrs}
              rows={3}
              value={value}
              onChange={(event) => onChange(event.target.value)}
            />
          ) : field.kind === "select" ? (
            <select {...attrs} value={value} onChange={(event) => onChange(event.target.value)}>
              <option value="">Select an option</option>
              {field.options?.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          ) : (
            <input
              {...attrs}
              type={field.kind || "text"}
              autoComplete={field.autoComplete}
              min={field.kind === "date" ? today() : field.min}
              value={value}
              onChange={(event) => onChange(event.target.value)}
            />
          )}
        </>
      )}
      {field.help && (
        <p className="field-help" id={`${id}-help`}>
          {field.help}
        </p>
      )}
      {error && (
        <p className="field-error" id={`${id}-error`}>
          {error}
        </p>
      )}
    </div>
  );
}
function ErrorSummary({ errors, prefix }: { errors: Errors; prefix: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    ref.current?.focus();
  }, [errors]);
  return (
    <div className="feedback feedback--error" role="alert" ref={ref} tabIndex={-1}>
      <strong>Please check the following:</strong>
      <ul>
        {Object.entries(errors).map(([key, message]) => (
          <li key={key}>
            <a
              href={`#${prefix}-${key}`}
              onClick={(event) => {
                event.preventDefault();
                document.getElementById(`${prefix}-${key}`)?.focus();
              }}
            >
              {message}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
function Feedback({
  status,
  successTitle,
  children,
}: {
  status: Status;
  successTitle: string;
  children?: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (status === "success" || status === "error") ref.current?.focus();
  }, [status]);
  if (status === "success")
    return (
      <div className="feedback feedback--success" role="status" tabIndex={-1} ref={ref}>
        <Icon name="check" />
        <div>
          <h2>{successTitle}</h2>
          {children}
        </div>
      </div>
    );
  if (status === "error")
    return (
      <div className="feedback feedback--error" role="alert" tabIndex={-1} ref={ref}>
        <strong>The demo request could not be submitted.</strong>
        <p>No information was sent. Your entries are still here; please try again.</p>
      </div>
    );
  return null;
}
function useDemoSubmit() {
  const [params] = useSearchParams();
  const [status, setStatus] = useState<Status>("idle");
  const attempted = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timer.current !== null) clearTimeout(timer.current);
    },
    [],
  );
  function submit() {
    if (timer.current !== null) return;
    const fail = !attempted.current && params.get("demo") === "error";
    attempted.current = true;
    setStatus("pending");
    timer.current = setTimeout(() => {
      timer.current = null;
      setStatus(fail ? "error" : "success");
    }, 560);
  }
  return { status, submit };
}

export function InquiryForm({
  kind,
  submitLabel,
}: {
  kind: keyof typeof fields;
  submitLabel: string;
}) {
  const prefix = useId();
  const [values, setValues] = useState<Values>({});
  const [errors, setErrors] = useState<Errors>({});
  const { status, submit } = useDemoSubmit();
  const schema = fields[kind];
  function handle(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next = validate(schema, values);
    setErrors(next);
    if (!Object.keys(next).length) submit();
  }
  if (status === "success")
    return (
      <Feedback status={status} successTitle="Demo inquiry received">
        <p>No message has been sent.</p>
        {kind === "banquet" && <p>This inquiry does not reserve the venue.</p>}
      </Feedback>
    );
  return (
    <form className="inquiry-form" onSubmit={handle} noValidate>
      <p className="field-help">Fields marked * are required. This demo does not send messages.</p>
      {!!Object.keys(errors).length && <ErrorSummary errors={errors} prefix={prefix} />}
      <Feedback status={status} successTitle="Demo inquiry received" />
      <div className="form-grid">
        {schema.map((field) => (
          <FormField
            key={field.name}
            prefix={prefix}
            field={field}
            value={values[field.name] || ""}
            error={errors[field.name]}
            disabled={status === "pending"}
            onChange={(value) => setValues((previous) => ({ ...previous, [field.name]: value }))}
          />
        ))}
      </div>
      <button type="submit" className="button button--primary" disabled={status === "pending"}>
        {status === "pending" ? "Submitting demo…" : status === "error" ? "Try Again" : submitLabel}
        <Icon name="arrow" size={18} />
      </button>
      <span className="sr-only" role="status">
        {status === "pending" ? "Submitting demo inquiry" : ""}
      </span>
    </form>
  );
}

const bookingDate: Field[] = [
  date,
  { name: "guests", label: "Party size", kind: "number", required: true, min: 1 },
];
const bookingContact: Field[] = [
  name,
  email,
  { ...phone, wide: true },
  {
    name: "notes",
    label: "Occasion, accessibility or dietary notes",
    kind: "textarea",
    wide: true,
  },
];
const stepNames = ["Your table", "Your details", "Review"];
function dateLabel(value: string) {
  return value
    ? new Intl.DateTimeFormat("en", { dateStyle: "full", timeZone: "UTC" }).format(
        new Date(`${value}T12:00:00Z`),
      )
    : "";
}
function isClosed(value: string) {
  if (!value) return false;
  const weekIndex = new Date(`${value}T12:00:00Z`).getUTCDay();
  return !hours[(weekIndex + 6) % 7]?.dinner && !hours[(weekIndex + 6) % 7]?.lunch;
}
function BookingSummary({ values }: { values: Values }) {
  return (
    <dl className="review-summary">
      <div>
        <dt>Date</dt>
        <dd>{dateLabel(values.date)}</dd>
      </div>
      <div>
        <dt>Preferred time</dt>
        <dd>{values.time}</dd>
      </div>
      <div>
        <dt>Party</dt>
        <dd>
          {values.guests} {Number(values.guests) === 1 ? "guest" : "guests"}
        </dd>
      </div>
      <div>
        <dt>Name</dt>
        <dd>{values.name}</dd>
      </div>
      <div>
        <dt>Email</dt>
        <dd>{values.email}</dd>
      </div>
      {values.phone && (
        <div>
          <dt>Phone</dt>
          <dd>{values.phone}</dd>
        </div>
      )}
      {values.notes && (
        <div>
          <dt>Notes</dt>
          <dd>{values.notes}</dd>
        </div>
      )}
    </dl>
  );
}
export function BookingForm() {
  const prefix = useId();
  const [step, setStep] = useState(0);
  const [values, setValues] = useState<Values>({});
  const [errors, setErrors] = useState<Errors>({});
  const [unavailable, setUnavailable] = useState("");
  const { status, submit } = useDemoSubmit();
  const heading = useRef<HTMLHeadingElement>(null);
  const lastStep = useRef(step);
  useEffect(() => {
    if (lastStep.current !== step) heading.current?.focus();
    lastStep.current = step;
  }, [step]);
  const closed = isClosed(values.date);
  function edit(key: string, value: string) {
    if (key === "date") setUnavailable("");
    setValues((previous) => ({
      ...previous,
      [key]: value,
      ...(key === "date" ? { time: "" } : {}),
    }));
  }
  function move(next: number) {
    setErrors({});
    setStep(next);
  }
  function next(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (step === 2) {
      const dateIssues = validate(bookingDate, values);
      if (closed) dateIssues.date = "This is a sample closed day. Choose another date.";
      if (!dateSlots.some((slot) => slot.time === values.time && !slot.unavailable))
        dateIssues.time = "Choose an available demo time slot.";
      const contactIssues = validate(bookingContact, values);
      if (Object.keys(dateIssues).length || Object.keys(contactIssues).length) {
        setStep(Object.keys(dateIssues).length ? 0 : 1);
        setErrors(Object.keys(dateIssues).length ? dateIssues : contactIssues);
        return;
      }
      submit();
      return;
    }
    const issues = validate(step === 0 ? bookingDate : bookingContact, values);
    if (step === 0 && closed) issues.date = "This is a sample closed day. Choose another date.";
    else if (step === 0 && !values.time) issues.time = "Choose a demo time slot.";
    if (Object.keys(issues).length) setErrors(issues);
    else move(step + 1);
  }
  if (status === "success")
    return (
      <Feedback status={status} successTitle="Reservation request preview">
        <p>This is a demo; no reservation has been made.</p>
        <BookingSummary values={values} />
      </Feedback>
    );
  const render = (field: Field) => (
    <FormField
      key={field.name}
      field={field}
      prefix={prefix}
      value={values[field.name] || ""}
      error={errors[field.name]}
      onChange={(value) => edit(field.name, value)}
    />
  );
  return (
    <div className="booking-form">
      <ol className="booking-steps" aria-label="Booking steps">
        {stepNames.map((item, index) => (
          <li
            key={item}
            aria-current={index === step ? "step" : undefined}
            className={index < step ? "step-complete" : ""}
          >
            <span>{index < step ? <Icon name="check" size={15} /> : `0${index + 1}`}</span>
            {item}
          </li>
        ))}
      </ol>
      <form noValidate onSubmit={next}>
        <p className="field-help booking-demo-note">Preview only. No reservation is made and no details are sent. Fields marked * are required.</p>
        <h2 tabIndex={-1} ref={heading}>
          {["Choose your table", "Tell us about yourself", "Review your request"][step]}
        </h2>
        {!!Object.keys(errors).length && <ErrorSummary errors={errors} prefix={prefix} />}
        <Feedback status={status} successTitle="Reservation request preview" />
        {step === 0 && (
          <>
            <div className="form-grid">{bookingDate.map(render)}</div>
            <fieldset
              id={`${prefix}-time`}
              tabIndex={-1}
              className="slot-field"
              aria-invalid={!!errors.time || undefined}
              aria-describedby={`${prefix}-slot-hint ${errors.time ? `${prefix}-slot-error` : ""}`}
            >
              <legend>Preferred time *</legend>
              <p className="field-help" id={`${prefix}-slot-hint`}>
                Demo time slots · not live availability
              </p>
              {closed ? (
                <p className="field-error">This is a sample closed day. Try a different date.</p>
              ) : (
                <div className="slots">
                  {dateSlots.map((slot) => (
                    <button
                      type="button"
                      key={slot.time}
                      className="chip"
                      aria-pressed={!slot.unavailable && values.time === slot.time}
                      onClick={() => {
                        if (slot.unavailable) {
                          setUnavailable(slot.time);
                          edit("time", "");
                        } else {
                          setUnavailable("");
                          edit("time", slot.time);
                        }
                      }}
                    >
                      {slot.time}
                      {slot.unavailable && <small>Unavailable</small>}
                    </button>
                  ))}
                </div>
              )}
              {unavailable && !closed && (
                <p role="status" className="field-error">
                  {unavailable} is unavailable in this demo. Try 5:45 pm or 7:15 pm instead.
                </p>
              )}
              {errors.time && (
                <p className="field-error" id={`${prefix}-slot-error`}>
                  {errors.time}
                </p>
              )}
            </fieldset>
          </>
        )}
        {step === 1 && <div className="form-grid">{bookingContact.map(render)}</div>}
        {step === 2 && (
          <>
            <BookingSummary values={values} />
            <p className="field-help">
              This is a request, not a confirmation. No information will be sent in this demo.
            </p>
          </>
        )}
        <div className="actions booking-actions">
          {step > 0 && (
            <button
              type="button"
              className="button button--outline"
              onClick={() => move(step - 1)}
              disabled={status === "pending"}
            >
              <Icon name="left" size={17} /> Back
            </button>
          )}
          <button className="button button--primary" type="submit" disabled={status === "pending"}>
            {step < 2
              ? "Continue"
              : status === "pending"
                ? "Submitting demo…"
                : status === "error"
                  ? "Try Again"
                  : "Send Reservation Request"}
          </button>
        </div>
        <span className="sr-only" role="status">
          {status === "pending" ? "Submitting demo request" : ""}
        </span>
      </form>
    </div>
  );
}
export function BookingAside() {
  return (
    <aside className="booking-aside">
      <Photo photo="window-table" eager />
      <div>
        <span className="eyebrow">Before you visit</span>
        <h2>A table for you.</h2>
        <p>
          Reservations are requests until the restaurant confirms your date, time, and party size.
        </p>
        <Link className="text-link" to={paths.hours}>
          See visiting hours <Icon name="arrow" size={17} />
        </Link>
        <Link className="text-link" to={paths.banquet}>
          Planning a private event? <Icon name="arrow" size={17} />
        </Link>
      </div>
    </aside>
  );
}
