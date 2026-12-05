import { FormEvent, useEffect, useState } from "react";
import { Icon } from "./Icon";
import { waUrl } from "../site";

type Status = "idle" | "sending" | "success" | "error";

const INQUIRY_EMAIL = "info@tsglobaltrade.com";
const FORM_ENDPOINT = `https://formsubmit.co/ajax/${INQUIRY_EMAIL}`;

type InquiryField = [label: string, value: string];

function getField(data: FormData, name: string) {
  return String(data.get(name) ?? "").trim();
}

function mailtoHref(fields: InquiryField[], subject: string) {
  const body = fields.map(([label, value]) => `${label}: ${value}`).join("\n");
  return `mailto:${INQUIRY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function Field({
  label,
  name,
  required,
  type = "text",
  placeholder,
  children,
}: {
  label: string;
  name: string;
  required?: boolean;
  type?: string;
  placeholder?: string;
  children?: React.ReactNode;
}) {
  return (
    <label className="field">
      <span>
        {label}
        {required && <b> *</b>}
      </span>
      {children ?? <input name={name} type={type} placeholder={placeholder} required={required} />}
    </label>
  );
}

function useInquiryForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [fallbackHref, setFallbackHref] = useState(
    `mailto:${INQUIRY_EMAIL}?subject=${encodeURIComponent("Trade inquiry")}`,
  );

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;

    if (!form.checkValidity()) {
      setStatus("error");
      setError("Please complete all required fields before submitting.");
      return;
    }

    const data = new FormData(form);
    const email = getField(data, "email");
    const type = getField(data, "type");
    const product = getField(data, "product");
    const quantity = getField(data, "quantity");
    const unit = getField(data, "unit");

    const fields = (
      [
        ["Full name", getField(data, "name")],
        ["Company name", getField(data, "company")],
        ["Email address", email],
        ["WhatsApp / phone", getField(data, "phone")],
        ["Inquiry type", type],
        ["Product / commodity", product],
        ["Required quantity", [quantity, unit].filter(Boolean).join(" ")],
        ["Country of origin", getField(data, "origin")],
        ["Destination country", getField(data, "destination")],
        ["Submitted from", getField(data, "source")],
        ["Additional requirements", getField(data, "message")],
      ] as InquiryField[]
    ).filter(([, value]) => value);

    const subject = `New trade inquiry — ${type}: ${product}`;
    const payload: Record<string, string> = {
      _subject: subject,
      _template: "table",
      _captcha: "false",
      _honey: getField(data, "_honey"),
    };

    for (const [label, value] of fields) payload[label] = value;
    if (email) payload._replyto = email;

    setFallbackHref(mailtoHref(fields, subject));
    setError("");
    setStatus("sending");

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json().catch(() => null)) as { success?: string } | null;

      if (!response.ok || String(result?.success) === "false") {
        throw new Error("Submission failed");
      }

      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
      setError("We couldn’t send your inquiry right now. Please try again or email us directly.");
    }
  };

  return { status, error, fallbackHref, submit };
}

export function ContactForm({
  compact = false,
  source,
}: {
  compact?: boolean;
  source?: string;
}) {
  const { status, error, fallbackHref, submit } = useInquiryForm();
  const submittedFrom = source ?? (compact ? "Website inquiry popup" : "Contact page");
  if (status === "success")
    return (
      <div className="form-success">
        <span>
          <Icon name="check" />
        </span>
        <h3>Inquiry sent</h3>
        <p>
          Thank you for sharing your requirements. Our team will review your inquiry and respond
          shortly. For urgent matters, continue on WhatsApp.
        </p>
        <a href={waUrl()} target="_blank" rel="noreferrer" className="btn btn-primary">
          Continue on WhatsApp
        </a>
      </div>
    );
  return (
    <form className={`inquiry-form ${compact ? "inquiry-form--compact" : ""}`} onSubmit={submit}>
      <input type="hidden" name="source" value={submittedFrom} />
      <input
        type="text"
        name="_honey"
        className="honey-field"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />
      <div className="form-grid">
        <Field label="Full name" name="name" required placeholder="Your full name" />
        {!compact && (
          <Field label="Company name" name="company" placeholder="Company or organization" />
        )}
        {!compact && (
          <Field
            label="Email address"
            name="email"
            type="email"
            required
            placeholder="name@company.com"
          />
        )}
        {!compact && (
          <Field label="WhatsApp / phone" name="phone" required placeholder="+00 000 000 0000" />
        )}
        <Field label="Inquiry type" name="type" required>
          <select name="type" required defaultValue="">
            <option value="" disabled>
              Select inquiry type
            </option>
            <option>Import</option>
            <option>Export</option>
            <option>General Trade</option>
            <option>Product Sourcing</option>
            <option>Other</option>
          </select>
        </Field>
        <Field
          label="Product / commodity"
          name="product"
          required
          placeholder="What are you looking for?"
        />
        <Field label="Required quantity" name="quantity" required placeholder="e.g. 20" />
        <Field label="Unit" name="unit" required>
          <select name="unit" required defaultValue="">
            <option value="" disabled>
              Select unit
            </option>
            <option>KG</option>
            <option>Ton</option>
            <option>Pieces</option>
            <option>Containers</option>
            <option>Other</option>
          </select>
        </Field>
        {!compact && <Field label="Country of origin" name="origin" placeholder="Origin country" />}
        <Field
          label={compact ? "Country / destination" : "Destination country"}
          name="destination"
          required
          placeholder="Destination market"
        />
      </div>
      <Field label="Additional requirements" name="message" required>
        <textarea
          name="message"
          rows={compact ? 3 : 5}
          required
          placeholder="Tell us about specifications, timing, and any other requirements."
        />
      </Field>
      {status === "error" && (
        <p className="form-error">
          {error} <a href={fallbackHref}>Email us directly</a>
        </p>
      )}
      <button className="btn btn-primary btn-large" type="submit" disabled={status === "sending"}>
        {status === "sending" ? (
          "Sending…"
        ) : (
          <>
            Submit inquiry <Icon name="arrow" size={18} />
          </>
        )}
      </button>
      <p className="form-note">
        By submitting, you agree to be contacted about this business inquiry.
      </p>
    </form>
  );
}

export function InquiryModal() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (sessionStorage.getItem("trade-inquiry-seen")) return;
    const onScroll = () => {
      const progress =
        (window.scrollY + window.innerHeight) / document.documentElement.scrollHeight;
      if (progress >= 0.56) {
        setOpen(true);
        sessionStorage.setItem("trade-inquiry-seen", "true");
        window.removeEventListener("scroll", onScroll);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (!open) return null;
  return (
    <div
      className="modal-backdrop"
      onMouseDown={(e) => e.target === e.currentTarget && setOpen(false)}
    >
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <button className="modal-close" onClick={() => setOpen(false)} aria-label="Close inquiry">
          <Icon name="close" />
        </button>
        <div className="modal-heading">
          <span className="eyebrow">Trade inquiry</span>
          <h2 id="modal-title">Looking for import or export solutions?</h2>
          <p>
            Tell us what you’re looking for and our team will help you explore the right trade
            opportunities.
          </p>
        </div>
        <ContactForm compact />
        <a href={waUrl()} target="_blank" rel="noreferrer" className="modal-wa">
          <Icon name="phone" size={18} /> Prefer a quick conversation? Chat on WhatsApp
        </a>
      </div>
    </div>
  );
}
