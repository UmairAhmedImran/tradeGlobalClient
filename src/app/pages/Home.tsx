import { Link } from "react-router";
import { CTA, ProductGrid, SectionHead, ServiceGrid } from "../components/Sections";
import { Icon } from "../components/Icon";
import { OfficeLocation } from "../components/OfficeLocation";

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
            <span className="eyebrow eyebrow--light">Indenting · Export · Import</span>
            <h1>
              Your gateway to <em>global trade.</em>
            </h1>
            <p>
              TS Global Trade connects manufacturers, suppliers, distributors and institutional
              buyers across domestic and international markets.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-light btn-large" to="/services">
                Explore our business <Icon name="arrow" size={18} />
              </Link>
              <Link className="btn btn-glass btn-large" to="/contact">
                Request a quote
              </Link>
            </div>
          </div>
          <div className="hero-note">
            <span>Karachi · Pakistan</span>
            <strong>Connecting markets</strong>
            <small>Facilitating trade · Creating opportunities</small>
          </div>
        </div>
        <a className="scroll-cue" href="#trust">
          <span /> Discover our capabilities
        </a>
      </section>

      <section className="trust-strip" id="trust">
        <div className="container stats-grid">
          <div className="stats-intro">
            <span>Cross-border commerce</span>
            <p>Our principal business divisions</p>
          </div>
          {stats.map(([n, l]) => (
            <div className="stat" key={l}>
              <strong>{n}</strong>
              <span>{l}</span>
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
                <small>Our focus</small>Markets in motion
              </span>
            </div>
          </div>
          <div className="split-copy">
            <SectionHead
              eyebrow="Who we are"
              title="Bridging businesses across borders."
              text="TS Global Trade is an international indenting, general trading and cross-border sourcing enterprise headquartered in Karachi, Pakistan. Through commercial intelligence and structured coordination, we bridge global supply and regional demand."
            />
            <div className="mission-row">
              <div>
                <span>01</span>
                <h3>Our mission</h3>
                <p>
                  Facilitate international commerce through strategic sourcing, representation and
                  transparent business practices.
                </p>
              </div>
              <div>
                <span>02</span>
                <h3>Our vision</h3>
                <p>
                  Become a trusted international trade intermediary strengthening sustainable
                  economic relationships.
                </p>
              </div>
            </div>
            <Link className="text-link" to="/about">
              Learn about our approach <Icon name="arrow" size={17} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <SectionHead
            eyebrow="What we do"
            title="Commercial capability across the trade journey."
            text="International indenting is at the core of our business, complemented by export, import and diversified general trading."
          />
          <ServiceGrid />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="head-row">
            <SectionHead
              eyebrow="What we trade"
              title="Diversified trade across industries."
              text="Our approach is driven by market demand, supplier capabilities, commercial feasibility and evolving industry requirements."
            />
            <Link className="text-link" to="/products">
              Explore all categories <Icon name="arrow" size={17} />
            </Link>
          </div>
          <ProductGrid limit={3} />
        </div>
      </section>

      <section className="section why-section">
        <div className="container why-grid">
          <SectionHead
            light
            eyebrow="Why TS Global Trade"
            title="A global perspective on commercial opportunity."
            text="A commercially focused approach with particular emphasis on Pakistan, OIC member states and wider international markets."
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

      <section className="section map-section">
        <div className="container map-layout">
          <div>
            <SectionHead
              eyebrow="Global presence"
              title="Strengthening international commercial connectivity."
              text="Our target-market strategy places emphasis on intra-OIC trade, regional economic integration and cross-border cooperation."
            />
            <div className="region-list">
              {[
                "Pakistan",
                "Middle East & GCC",
                "Central Asia",
                "Türkiye",
                "Southeast Asia",
                "Africa",
              ].map((r, i) => (
                <span key={r}>
                  <b>0{i + 1}</b>
                  {r}
                </span>
              ))}
            </div>
            <p className="placeholder-note">
              These are target markets and development priorities, not a claim of existing
              operational presence.
            </p>
          </div>
          <div className="world-map" aria-label="Stylized global market map">
            <div className="map-orbit" />
            <Icon name="globe" size={360} />
            <i className="pin p1" />
            <i className="pin p2" />
            <i className="pin p3" />
            <i className="pin p4" />
          </div>
        </div>
      </section>

      <section className="section process-section">
        <div className="container">
          <SectionHead
            center
            eyebrow="How it works"
            title="From inquiry to opportunity."
            text="A straightforward, transparent process designed for business."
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
                <h3>{x}</h3>
                <p>
                  {
                    [
                      "Share the product, quantity, and destination.",
                      "We clarify specifications and priorities.",
                      "Review the proposed commercial path.",
                      "Move forward with aligned expectations.",
                    ][i]
                  }
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section testimonial-section">
        <div className="container testimonial">
          <Icon name="quote" size={42} />
          <blockquote>
            “Your future client testimonial can appear here once an approved, verified statement is
            available.”
          </blockquote>
          <div>
            <strong>Testimonial placeholder</strong>
            <span>Client name · Company · Market</span>
          </div>
        </div>
      </section>
      <OfficeLocation compact />
      <CTA />
    </>
  );
}
