import { FormEvent, useEffect, useState } from "react";
import { Icon } from "./Icon";
import { waUrl } from "../site";

type Status = "idle" | "success" | "error";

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

function useDemoSubmit() {
  const [status, setStatus] = useState<Status>("idle");
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!event.currentTarget.checkValidity()) return setStatus("error");
    setStatus("success");
    event.currentTarget.reset();
  };
  return { status, setStatus, submit };
}

export function ContactForm({ compact = false }: { compact?: boolean }) {
  const { status, submit } = useDemoSubmit();
  if (status === "success")
    return (
      <div className="form-success">
        <span>
          <Icon name="check" />
        </span>
        <h3>Inquiry received</h3>
        <p>
          Thank you for sharing your requirements. Continue on WhatsApp for direct commercial
          follow-up with TS Global Trade.
        </p>
        <a href={waUrl()} target="_blank" rel="noreferrer" className="btn btn-primary">
          Continue on WhatsApp
        </a>
      </div>
    );
  return (
    <form className={`inquiry-form ${compact ? "inquiry-form--compact" : ""}`} onSubmit={submit}>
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
        <p className="form-error">Please complete all required fields before submitting.</p>
      )}
      <button className="btn btn-primary btn-large" type="submit">
        Submit inquiry <Icon name="arrow" size={18} />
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
