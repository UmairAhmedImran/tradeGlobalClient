import { Link } from "react-router";
import { Icon } from "./Icon";
import { products, services, site } from "../site";
import { useI18n } from "../i18n";

export function SectionHead({
  eyebrow,
  title,
  text,
  light = false,
  center = false,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  light?: boolean;
  center?: boolean;
}) {
  return (
    <div
      className={`section-head ${light ? "section-head--light" : ""} ${center ? "section-head--center" : ""}`}
    >
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text: string;
}) {
  const { t } = useI18n();
  return (
    <section className="page-hero">
      <div className="page-hero-lines" />
      <div className="container">
        <div className="page-hero-copy">
          <span className="eyebrow">{eyebrow}</span>
          <h1>{title}</h1>
          <p>{text}</p>
        </div>
        <div className="breadcrumb">
          <Link to="/">{t("Home")}</Link>
          <span>/</span>
          <strong>{eyebrow}</strong>
        </div>
      </div>
    </section>
  );
}

export function ServiceGrid() {
  const { t } = useI18n();
  return (
    <div className="service-grid">
      {services.map((s, i) => (
        <article className="service-card" key={s.title}>
          <span className="service-no">0{i + 1}</span>
          <div className="icon-box">
            <Icon name={s.icon} />
          </div>
          <h3>{t(s.title)}</h3>
          <p>{t(s.text)}</p>
          <Link to="/services">
            {t("Learn more")} <Icon name="arrow" size={16} />
          </Link>
        </article>
      ))}
    </div>
  );
}

export function ProductGrid({ limit }: { limit?: number }) {
  const { t } = useI18n();
  return (
    <div className="product-grid">
      {products.slice(0, limit).map((p, i) => (
        <article
          className={`product-card ${i === 0 && !limit ? "product-card--wide" : ""}`}
          key={p.title}
        >
          <img src={p.image} alt="" />
          <div className="product-shade" />
          <div className="product-copy">
            <span>{t(p.tag)}</span>
            <h3>{t(p.title)}</h3>
            <Link to="/contact">
              {t("View details")} <Icon name="arrow" size={16} />
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}

export function CTA() {
  const { t } = useI18n();
  return (
    <section className="cta-section">
      <div className="container cta-inner">
        <div>
          <span className="eyebrow">{t("Partner with us")}</span>
          <h2>{t("Building commercial relationships across borders.")}</h2>
          <p>
            {t(
              "Seeking international representation, new export markets, procurement opportunities or cross-border partnerships? We welcome your inquiry.",
            )}
          </p>
        </div>
        <div className="cta-actions">
          <a className="btn btn-light btn-large" href={`mailto:${site.email}`}>
            <Icon name="mail" size={19} /> {t("Submit a sourcing inquiry")}
          </a>
          <Link className="btn btn-outline-light btn-large" to="/contact">
            {t("Become a business partner")} <Icon name="arrow" size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
