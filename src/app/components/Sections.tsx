import { Link } from "react-router";
import { Icon } from "./Icon";
import { products, services, waUrl } from "../site";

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
          <Link to="/">Home</Link>
          <span>/</span>
          <strong>{eyebrow}</strong>
        </div>
      </div>
    </section>
  );
}

export function ServiceGrid() {
  return (
    <div className="service-grid">
      {services.map((s, i) => (
        <article className="service-card" key={s.title}>
          <span className="service-no">0{i + 1}</span>
          <div className="icon-box">
            <Icon name={s.icon} />
          </div>
          <h3>{s.title}</h3>
          <p>{s.text}</p>
          <Link to="/services">
            Learn more <Icon name="arrow" size={16} />
          </Link>
        </article>
      ))}
    </div>
  );
}

export function ProductGrid({ limit }: { limit?: number }) {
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
            <span>{p.tag}</span>
            <h3>{p.title}</h3>
            <Link to="/contact">
              View details <Icon name="arrow" size={16} />
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}

export function CTA() {
  return (
    <section className="cta-section">
      <div className="cta-globe">
        <Icon name="globe" size={190} />
      </div>
      <div className="container cta-inner">
        <div>
          <span className="eyebrow">Partner with us</span>
          <h2>
            Building commercial relationships
            <br />
            across borders.
          </h2>
          <p>
            Seeking international representation, new export markets, procurement opportunities or
            cross-border partnerships? We welcome your inquiry.
          </p>
        </div>
        <div className="cta-actions">
          <a className="btn btn-light btn-large" href={waUrl()} target="_blank" rel="noreferrer">
            <Icon name="phone" size={19} /> Submit a sourcing inquiry
          </a>
          <Link className="btn btn-outline-light btn-large" to="/contact">
            Become a business partner <Icon name="arrow" size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
