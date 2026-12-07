import { Link } from "react-router";
import { CTA, ProductGrid, SectionHead, ServiceGrid } from "../components/Sections";
import { Icon } from "../components/Icon";
import { useI18n } from "../i18n";

const stats = [
  ["01", "International indenting"],
  ["02", "Export development"],
  ["03", "Import & procurement"],
  ["04", "General trading"],
];
const benefits = [
  [
    "globe",
    "International business outlook",
    "A framework designed to pursue commercial opportunities beyond domestic boundaries.",
  ],
  [
    "shield",
    "Indenting-led model",
    "Connecting international supply capabilities with buyer requirements.",
  ],
  [
    "link",
    "Transparent practices",
    "Clear communication, ethical conduct and mutually agreed commercial terms.",
  ],
  [
    "check",
    "Partnership-oriented",
    "Sustainable and mutually beneficial manufacturer, supplier and buyer relationships.",
  ],
];

export default function Home() {
  const { t } = useI18n();
  return (
    <>
      <section className="home-hero">
        <img
          className="hero-image"
          src="/images/port-hero.png"
          alt="Container ship at an international port"
        />
        <div className="hero-overlay" />
        <div className="hero-route route-a" />
        <div className="hero-route route-b" />
        <div className="container hero-inner">
          <div className="hero-copy">
            <span className="eyebrow eyebrow--light">{t("Indenting · Export · Import")}</span>
            <h1>
              {t("Your gateway to")} <em>{t("global trade.")}</em>
            </h1>
            <p>
              {t("TS Global Trade connects manufacturers, suppliers, distributors and institutional buyers across domestic and international markets.")}
            </p>
            <div className="hero-actions">
              <Link className="btn btn-light btn-large" to="/services">
                {t("Explore our business")} <Icon name="arrow" size={18} />
              </Link>
              <Link className="btn btn-glass btn-large" to="/contact">
                {t("Request a quote")}
              </Link>
            </div>
          </div>
          <div className="hero-note">
            <span>{t("Worldwide · Trade")}</span>
            <strong>{t("Connecting markets")}</strong>
            <small>{t("Facilitating trade · Creating opportunities")}</small>
          </div>
        </div>
        <a className="scroll-cue" href="#trust">
          <span /> {t("Discover our capabilities")}
        </a>
      </section>

      <section className="trust-strip" id="trust">
        <div className="container stats-grid">
          <div className="stats-intro">
            <span>{t("Cross-border commerce")}</span>
            <p>{t("Our principal business divisions")}</p>
          </div>
          {stats.map(([n, l]) => (
            <div className="stat" key={l}>
              <strong>{n}</strong>
              <span>{t(l)}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div className="image-composition">
            <img
              src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1200&q=85"
              alt="Cargo containers at an international port"
            />
            <div className="image-label">
              <Icon name="globe" />
              <span>
                <small>{t("Our focus")}</small>{t("Markets in motion")}
              </span>
            </div>
          </div>
          <div className="split-copy">
            <SectionHead
              eyebrow={t("Who we are")}
              title={t("Bridging businesses across borders.")}
              text={t("TS Global Trade is an international indenting, general trading and cross-border sourcing enterprise. Through commercial intelligence and structured coordination, we bridge global supply and regional demand.")}
            />
            <div className="mission-row">
              <div>
                <span>01</span>
                <h3>{t("Our mission")}</h3>
                <p>
                  {t("Facilitate international commerce through strategic sourcing, representation and transparent business practices.")}
                </p>
              </div>
              <div>
                <span>02</span>
                <h3>{t("Our vision")}</h3>
                <p>
                  {t("Become a trusted international trade intermediary strengthening sustainable economic relationships.")}
                </p>
              </div>
            </div>
            <Link className="text-link" to="/about">
              {t("Learn about our approach")} <Icon name="arrow" size={17} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <SectionHead
            eyebrow={t("What we do")}
            title={t("Commercial capability across the trade journey.")}
            text={t("International indenting is at the core of our business, complemented by export, import and diversified general trading.")}
          />
          <ServiceGrid />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="head-row">
            <SectionHead
              eyebrow={t("What we trade")}
              title={t("Diversified trade across industries.")}
              text={t("Our approach is driven by market demand, supplier capabilities, commercial feasibility and evolving industry requirements.")}
            />
            <Link className="text-link" to="/products">
              {t("Explore all categories")} <Icon name="arrow" size={17} />
            </Link>
          </div>
          <ProductGrid limit={3} />
        </div>
      </section>

      <section className="section why-section">
        <div className="container why-grid">
          <SectionHead
            light
            eyebrow={t("Why TS Global Trade")}
            title={t("A global perspective on commercial opportunity.")}
            text={t("A commercially focused approach with an international outlook across wider global markets.")}
          />
          <div className="benefit-grid">
            {benefits.map(([icon, title, text]) => (
              <article key={title}>
                <Icon name={icon} />
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section process-section">
        <div className="container">
          <SectionHead
            center
            eyebrow={t("How it works")}
            title={t("From inquiry to opportunity.")}
            text={t("A straightforward, transparent process designed for business.")}
          />
          <div className="process-line">
            {[
              "Submit your inquiry",
              "Discuss requirements",
              "Receive a trade proposal",
              "Proceed with business",
            ].map((x, i) => (
              <div key={x}>
                <span>0{i + 1}</span>
                <h3>{t(x)}</h3>
                <p>
                  {t(
                    [
                      "Share the product, quantity, and destination.",
                      "We clarify specifications and priorities.",
                      "Review the proposed commercial path.",
                      "Move forward with aligned expectations.",
                    ][i],
                  )}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
