import { useState } from "react";
import { Link } from "react-router";
import { ContactForm } from "../components/Forms";
import { Icon } from "../components/Icon";
import { OfficeLocation } from "../components/OfficeLocation";
import { CTA, PageHero, SectionHead } from "../components/Sections";
import { products, site, waUrl } from "../site";

const values = [
  "Commercial Integrity",
  "Transparency and Accountability",
  "Professional Excellence",
  "Ethical Business Practices",
  "Market Responsiveness",
  "Sustainable Business Relationships",
  "Mutual Value Creation",
];

const divisions = [
  {
    icon: "link",
    title: "International Indenting",
    subtitle: "Connecting global supply with market demand",
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=85",
    text: "International indenting represents the core business activity of TS Global Trade. We facilitate commercial relationships between international manufacturers, suppliers and prospective buyers through strategic sourcing, commercial representation and structured business coordination.",
    scope: [
      "International commercial and principal representation",
      "Buyer-supplier matchmaking and product sourcing",
      "RFQ coordination, negotiation and commercial liaison",
      "Market entry and international business development",
      "Purchase order and documentation coordination",
      "Third-country trade intermediation",
    ],
  },
  {
    icon: "outbound",
    title: "Export",
    subtitle: "Expanding market access beyond borders",
    image:
      "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=1200&q=85",
    text: "Our export division focuses on international market development, export promotion and connecting Pakistani manufacturers and suppliers with overseas buyers, with particular emphasis on OIC member states and wider global markets.",
    scope: [
      "International buyer and export-market development",
      "Product and manufacturer sourcing",
      "Quotation and international order facilitation",
      "Export documentation and shipment liaison",
      "Distribution development",
      "Private label, OEM and B2B export partnerships",
    ],
  },
  {
    icon: "inbound",
    title: "Import",
    subtitle: "Global procurement for domestic market requirements",
    image:
      "https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1200&q=85",
    text: "Our import division identifies international procurement opportunities and facilitates the sourcing of products, materials and commercial goods for Pakistani businesses, industrial enterprises, distributors and institutional buyers.",
    scope: [
      "International procurement and supplier identification",
      "Industrial and commercial product sourcing",
      "Product specification and import-order coordination",
      "Commercial negotiations",
      "Import documentation liaison",
      "Freight, logistics and domestic distribution opportunities",
    ],
  },
  {
    icon: "globe",
    title: "General Trading",
    subtitle: "Diversified trading across industries",
    image:
      "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?auto=format&fit=crop&w=1200&q=85",
    text: "Our diversified general trading framework enables domestic and international sourcing, wholesale trading, commercial supply, procurement facilitation and B2B development across multiple industries and geographical markets.",
    scope: [
      "Industrial products, machinery and engineering goods",
      "Automotive and industrial components",
      "Raw materials, commodities and chemicals",
      "Agricultural, food and textile products",
      "Packaging and construction materials",
      "General commercial merchandise",
    ],
  },
];

export function About() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Bridging businesses across borders."
        text="A commercially driven enterprise focused on international indenting, trade intermediation, general trading, export development and global procurement."
      />
      <section className="section">
        <div className="container editorial-grid">
          <div>
            <span className="eyebrow">Our company</span>
            <h2>Operating from Pakistan with an international outlook.</h2>
          </div>
          <div>
            <p className="lead">
              TS Global Trade serves as a commercial bridge between manufacturers, exporters,
              importers, distributors, wholesalers and institutional buyers.
            </p>
            <p>
              Our framework extends beyond conventional bilateral trade. We pursue opportunities in
              multilateral commerce, third-country trade facilitation and international commercial
              representation, enabling suppliers and buyers in different countries to establish
              direct commercial relationships.
            </p>
            <p>
              Our strategic focus includes Pakistan, the Middle East, Central Asia, Southeast Asia,
              Africa and the wider marketplace, with particular emphasis on strengthening intra-OIC
              trade and commercial cooperation.
            </p>
          </div>
        </div>
      </section>
      <section className="section section--soft">
        <div className="container values-layout">
          <div className="values-image">
            <img
              src="https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1100&q=85"
              alt="International business partners in discussion"
            />
          </div>
          <div>
            <SectionHead
              eyebrow="Purpose & direction"
              title="Sustainable value through global commerce."
            />
            <div className="value-block">
              <span>01</span>
              <div>
                <h3>Our vision</h3>
                <p>
                  To become a trusted international trade intermediary and general trading
                  enterprise, strengthening sustainable economic relationships across global
                  markets, particularly OIC member states.
                </p>
              </div>
            </div>
            <div className="value-block">
              <span>02</span>
              <div>
                <h3>Our mission</h3>
                <p>
                  To facilitate international commerce through strategic sourcing, commercial
                  representation, market development and transparent business practices.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHead center eyebrow="Core values" title="Principles behind every relationship." />
          <div className="core-grid core-grid--values">
            {values.map((title, index) => (
              <article key={title}>
                <span>0{index + 1}</span>
                <h3>{title}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}

export function Services() {
  return (
    <>
      <PageHero
        eyebrow="Business divisions"
        title="Indenting-led. Internationally focused."
        text="Structured commercial services connecting manufacturers, suppliers, buyers and markets across borders."
      />
      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow="Our business"
            title="Four divisions. One commercial purpose."
            text="We identify opportunities, align requirements and coordinate commercially viable relationships between relevant trading parties."
          />
          <div className="service-detail-list">
            {divisions.map((division, index) => (
              <article key={division.title}>
                <div className="service-detail-visual">
                  <img src={division.image} alt="" />
                  <span>0{index + 1}</span>
                </div>
                <div>
                  <div className="icon-box">
                    <Icon name={division.icon} />
                  </div>
                  <span className="service-kicker">{division.subtitle}</span>
                  <h2>{division.title}</h2>
                  <p>{division.text}</p>
                  <ul>
                    {division.scope.map((item) => (
                      <li key={item}>
                        <Icon name="check" size={17} /> {item}
                      </li>
                    ))}
                  </ul>
                  <Link className="btn btn-primary" to="/contact">
                    Discuss this division <Icon name="arrow" size={17} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section section--soft">
        <div className="container">
          <SectionHead
            center
            eyebrow="Who we work with"
            title="Aligned opportunities for suppliers and buyers."
          />
          <div className="partner-panels">
            <article>
              <span>For manufacturers & suppliers</span>
              <h3>Market access and commercial representation</h3>
              <p>
                We welcome international manufacturers and export-oriented enterprises seeking
                prospective buyers, distribution opportunities and representation in Pakistan and
                other viable markets.
              </p>
              <Link className="text-link" to="/contact">
                Explore representation <Icon name="arrow" size={17} />
              </Link>
            </article>
            <article>
              <span>For domestic & international buyers</span>
              <h3>Supplier identification and procurement support</h3>
              <p>
                We assist importers, distributors, wholesalers, industrial enterprises and
                institutional buyers in identifying suitable suppliers and coordinating sourcing
                requirements.
              </p>
              <Link className="text-link" to="/contact">
                Submit a sourcing inquiry <Icon name="arrow" size={17} />
              </Link>
            </article>
          </div>
        </div>
      </section>
      <section className="section third-country">
        <div className="container editorial-grid">
          <div>
            <span className="eyebrow">Third-country trade</span>
            <h2>Commercial relationships beyond bilateral routes.</h2>
          </div>
          <div>
            <p className="lead">Our scope is not restricted to transactions involving Pakistan.</p>
            <p>
              We seek to facilitate direct commercial arrangements between suppliers and buyers in
              different international markets without requiring goods to physically transit through
              Pakistan, subject to applicable regulations and contractual arrangements.
            </p>
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}

export function Products() {
  const [filter, setFilter] = useState("All");
  const filters = [
    "All",
    "Industrial",
    "Machinery",
    "Automotive",
    "Agricultural",
    "Materials",
    "Textiles",
  ];
  const shown =
    filter === "All" ? products : products.filter((product) => product.title.includes(filter));
  const framework = [
    "Incoterms® and Requests for Quotation",
    "Proforma Invoices and Purchase Orders",
    "Letters of Credit and Telegraphic Transfers",
    "Minimum Order Quantities",
    "Commercial Invoices and Certificates of Origin",
    "Bills of Lading and technical documentation",
    "Supplier due diligence",
    "Trade compliance coordination",
  ];
  return (
    <>
      <PageHero
        eyebrow="General trading"
        title="Diversified trading across industries."
        text="A market-led approach to domestic and international sourcing, wholesale trade, commercial supply and procurement facilitation."
      />
      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow="Potential areas of trade"
            title="Opportunity driven, not category limited."
            text="Activities are guided by demand, supplier capability, commercial feasibility and applicable authorizations."
          />
          <div className="filter-row" role="group" aria-label="Trade category filters">
            {filters.map((item) => (
              <button
                className={filter === item ? "active" : ""}
                onClick={() => setFilter(item)}
                key={item}
              >
                {item}
              </button>
            ))}
          </div>
          <div className="product-grid product-grid--all">
            {shown.map((product) => (
              <article className="product-card" key={product.title}>
                <img src={product.image} alt="" />
                <div className="product-shade" />
                <div className="product-copy">
                  <span>{product.tag}</span>
                  <h3>{product.title}</h3>
                  <Link to="/contact">
                    Explore an opportunity <Icon name="arrow" size={16} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
          <div className="product-disclaimer">
            <Icon name="shield" />
            <p>
              Product availability and trading activities are subject to commercial feasibility,
              applicable regulations and required authorizations.
            </p>
          </div>
        </div>
      </section>
      <section className="section section--soft">
        <div className="container">
          <SectionHead
            eyebrow="Trade & commercial framework"
            title="Structured. Transparent. Commercially focused."
            text="Transaction responsibilities, payment arrangements, delivery terms and documentation are determined through mutually agreed commercial arrangements."
          />
          <div className="framework-grid">
            {framework.map((item, index) => (
              <div key={item}>
                <span>0{index + 1}</span>
                <p>{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}

export function Markets() {
  const regions = [
    [
      "01",
      "Pakistan",
      "Domestic procurement, manufacturer engagement, export development and commercial representation.",
    ],
    [
      "02",
      "Middle East & GCC",
      "International sourcing, export market development and commercial partnerships.",
    ],
    [
      "03",
      "Central Asia",
      "Cross-border trade facilitation, industrial sourcing and regional opportunities.",
    ],
    ["04", "Türkiye", "Manufacturer representation, strategic sourcing and third-country trade."],
    [
      "05",
      "Southeast Asia",
      "International procurement, manufacturing partnerships and diversified trading.",
    ],
    ["06", "Africa", "Export development, market exploration and international buyer engagement."],
    [
      "07",
      "Wider Markets",
      "Commercial opportunities across Europe, Asia and other viable international markets.",
    ],
  ];
  return (
    <>
      <PageHero
        eyebrow="Global markets"
        title="Strengthening international commercial connectivity."
        text="A strategic emphasis on OIC member states, regional economic integration and opportunities across wider global markets."
      />
      <section className="section markets-map">
        <div className="container market-map-grid">
          <div>
            <SectionHead
              light
              eyebrow="International outlook"
              title="Connecting supply capability with regional demand."
              text="Our geographical strategy supports sourcing, market development, representation and cross-border business cooperation."
            />
            <p className="placeholder-note light">
              These regions represent target markets and business-development priorities rather than
              a claim of existing operational presence.
            </p>
          </div>
          <div className="world-map world-map--light">
            <div className="map-orbit" />
            <Icon name="globe" size={380} />
            <i className="pin p1" />
            <i className="pin p2" />
            <i className="pin p3" />
            <i className="pin p4" />
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Priority regions" title="A platform for multilateral commerce." />
          <div className="region-cards">
            {regions.map(([number, title, text]) => (
              <article key={title}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{text}</p>
                <Link to="/contact">
                  Discuss this market <Icon name="arrow" size={16} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}

export function Contact() {
  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title="Let’s connect across borders."
        text="Contact TS Global Trade for indenting, general trading, export, import, procurement and commercial partnership inquiries."
      />
      <section className="section">
        <div className="container contact-layout">
          <aside>
            <SectionHead
              eyebrow="Start a conversation"
              title="Tell us about your commercial requirement."
              text="Manufacturers, exporters, importers, distributors, institutional buyers, OEMs and international trading houses are welcome."
            />
            <div className="contact-list">
              <a href={waUrl()} target="_blank" rel="noreferrer">
                <span>
                  <Icon name="phone" />
                </span>
                <div>
                  <small>Business WhatsApp</small>
                  <strong>{site.phoneDisplay}</strong>
                </div>
              </a>
              <div>
                <span>
                  <Icon name="mail" />
                </span>
                <div>
                  <small>Email</small>
                  <strong>{site.email}</strong>
                </div>
              </div>
              <div>
                <span>
                  <Icon name="pin" />
                </span>
                <div>
                  <small>Head office</small>
                  <strong>{site.address}</strong>
                </div>
              </div>
            </div>
            <div className="response-note">
              <span>Commercial process</span>
              <p>Requirement review → Sourcing / representation → Commercial coordination</p>
            </div>
          </aside>
          <div className="form-panel">
            <h2>Business inquiry form</h2>
            <p>Share the product, quantity, origin, destination and commercial requirement.</p>
            <ContactForm />
          </div>
        </div>
      </section>
      <OfficeLocation />
      <CTA />
    </>
  );
}

export function NotFound() {
  return (
    <section className="not-found">
      <span className="eyebrow">404 · Route not found</span>
      <h1>This trade route doesn’t exist.</h1>
      <p>Return to our homepage or start a business inquiry.</p>
      <Link className="btn btn-primary btn-large" to="/">
        Return home <Icon name="arrow" size={18} />
      </Link>
    </section>
  );
}
