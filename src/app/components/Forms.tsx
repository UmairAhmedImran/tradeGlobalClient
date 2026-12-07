import { FormEvent, useEffect, useState } from "react";
import { Icon } from "./Icon";
import { useI18n } from "../i18n";
import { formConfig, site } from "../site";

type Status = "idle" | "sending" | "success" | "error";

const INQUIRY_EMAIL = site.email;
const FORM_ENDPOINT = formConfig.endpoint;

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
        ["Phone number", getField(data, "phone")],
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
      subject,
      from_name: getField(data, "name") || site.name,
      _subject: subject,
      _template: "table",
      _captcha: "false",
      _honey: getField(data, "_honey"),
    };

    if (formConfig.accessKey && formConfig.accessKey !== "bd155b45-641a-4d53-b1bb-1369802cb949") {
      payload.access_key = formConfig.accessKey;
    }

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
      const result = (await response.json().catch(() => null)) as
        | { success?: boolean | string; ok?: boolean }
        | null;

      const ok =
        response.ok &&
        (result == null ||
          result.success === true ||
          result.success === "true" ||
          result.ok === true);

      if (!ok) {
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
  const { t } = useI18n();
  const { status, error, fallbackHref, submit } = useInquiryForm();
  const submittedFrom = source ?? (compact ? "Website inquiry popup" : "Contact page");
  if (status === "success")
    return (
      <div className="form-success">
        <span>
          <Icon name="check" />
        </span>
        <h3>{t("Inquiry sent")}</h3>
        <p>
          {t("Thank you for sharing your requirements. Our team will review your inquiry and respond shortly by email.")}
        </p>
        <a href={`mailto:${INQUIRY_EMAIL}`} className="btn btn-primary">
          {t("Email us directly")}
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
        <Field label={t("Full name")} name="name" required placeholder={t("Your full name")} />
        {!compact && (
          <Field label={t("Company name")} name="company" placeholder={t("Company or organization")} />
        )}
        {!compact && (
          <Field
            label={t("Email address")}
            name="email"
            type="email"
            required
            placeholder="name@company.com"
          />
        )}
        {!compact && (
          <Field label={t("Phone number")} name="phone" required placeholder="+00 000 000 0000" />
        )}
        <Field label={t("Inquiry type")} name="type" required>
          <select name="type" required defaultValue="">
            <option value="" disabled>
              {t("Select inquiry type")}
            </option>
            <option value="Indent">{t("Indent")}</option>
            <option value="Import">{t("Import")}</option>
            <option value="Export">{t("Export")}</option>
            <option value="General Trade">{t("General Trade")}</option>
            <option value="Product Sourcing">{t("Product Sourcing")}</option>
            <option value="Other">{t("Other")}</option>
          </select>
        </Field>
        <Field
          label={t("Product / commodity")}
          name="product"
          required
          placeholder={t("What are you looking for?")}
        />
        <Field label={t("Required quantity")} name="quantity" required placeholder={t("e.g. 20")} />
        <Field label={t("Unit")} name="unit" required>
          <select name="unit" required defaultValue="">
            <option value="" disabled>
              {t("Select unit")}
            </option>
            <option value="KG">{t("KG")}</option>
            <option value="Ton">{t("Ton")}</option>
            <option value="Pieces">{t("Pieces")}</option>
            <option value="Containers">{t("Containers")}</option>
            <option value="Other">{t("Other")}</option>
          </select>
        </Field>
        {!compact && <Field label={t("Country of origin")} name="origin" placeholder={t("Origin country")} />}
        <Field
          label={compact ? t("Country / destination") : t("Destination country")}
          name="destination"
          required
          placeholder={t("Destination market")}
        />
      </div>
      <Field label={t("Additional requirements")} name="message" required>
        <textarea
          name="message"
          rows={compact ? 3 : 5}
          required
          placeholder={t("Tell us about specifications, timing, and any other requirements.")}
        />
      </Field>
      {status === "error" && (
        <p className="form-error">
          {t(error)} <a href={fallbackHref}>{t("Email us directly")}</a>
        </p>
      )}
      <button className="btn btn-primary btn-large" type="submit" disabled={status === "sending"}>
        {status === "sending" ? (
          t("Sending...")
        ) : (
          <>
            {t("Submit inquiry")} <Icon name="arrow" size={18} />
          </>
        )}
      </button>
      <p className="form-note">
        {t("By submitting, you agree to be contacted about this business inquiry.")}
      </p>
    </form>
  );
}

export function InquiryModal() {
  const { t } = useI18n();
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
        <button className="modal-close" onClick={() => setOpen(false)} aria-label={t("Close inquiry")}>
          <Icon name="close" />
        </button>
        <div className="modal-heading">
          <span className="eyebrow">{t("Trade inquiry")}</span>
          <h2 id="modal-title">{t("Looking for import or export solutions?")}</h2>
          <p>
            {t("Tell us what you’re looking for and our team will help you explore the right trade opportunities.")}
          </p>
        </div>
        <ContactForm compact />
        <a href={`mailto:${INQUIRY_EMAIL}`} className="modal-wa">
          <Icon name="mail" size={18} /> {t("Prefer email? Contact us at")} {INQUIRY_EMAIL}
        </a>
      </div>
    </div>
  );
}
