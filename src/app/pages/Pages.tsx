import { useState } from "react";
import { Link } from "react-router";
import { ContactForm } from "../components/Forms";
import { Icon } from "../components/Icon";
import { CTA, PageHero, SectionHead } from "../components/Sections";
import { products, site } from "../site";
import { useI18n } from "../i18n";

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
    text: "Our export division focuses on international market development, export promotion and connecting manufacturers and suppliers with overseas buyers across global markets.",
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
    text: "Our import division identifies international procurement opportunities and facilitates the sourcing of products, materials and commercial goods for businesses, industrial enterprises, distributors and institutional buyers.",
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
  const { t } = useI18n();
  return (
    <>
      <PageHero
        eyebrow={t("About us")}
        title={t("Bridging businesses across borders.")}
        text={t("A commercially driven enterprise focused on international indenting, trade intermediation, general trading, export development and global procurement.")}
      />
      <section className="section">
        <div className="container editorial-grid">
          <div>
            <span className="eyebrow">{t("Our company")}</span>
            <h2>{t("An international commercial outlook.")}</h2>
          </div>
          <div>
            <p className="lead">
              {t("TS Global Trade serves as a commercial bridge between manufacturers, exporters, importers, distributors, wholesalers and institutional buyers.")}
            </p>
            <p>
              {t("Our framework extends beyond conventional bilateral trade. We pursue opportunities in multilateral commerce, third-country trade facilitation and international commercial representation, enabling suppliers and buyers in different countries to establish direct commercial relationships.")}
            </p>
            <p>
              {t("Our strategic focus includes Southeast Asia, the Middle East, Central Asia, Africa, Pakistan and the wider marketplace, with particular emphasis on strengthening international trade and commercial cooperation.")}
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
              eyebrow={t("Purpose & direction")}
              title={t("Sustainable value through global commerce.")}
            />
            <div className="value-block">
              <span>01</span>
              <div>
                <h3>{t("Our vision")}</h3>
                <p>
                  {t("To become a trusted international trade intermediary and general trading enterprise, strengthening sustainable economic relationships across global markets.")}
                </p>
              </div>
            </div>
            <div className="value-block">
              <span>02</span>
              <div>
                <h3>{t("Our mission")}</h3>
                <p>
                  {t("To facilitate international commerce through strategic sourcing, commercial representation, market development and transparent business practices.")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHead center eyebrow={t("Core values")} title={t("Principles behind every relationship.")} />
          <div className="core-grid core-grid--values">
            {values.map((title, index) => (
              <article key={title}>
                <span>0{index + 1}</span>
                <h3>{t(title)}</h3>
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
  const { t } = useI18n();
  return (
    <>
      <PageHero
        eyebrow={t("Business divisions")}
        title={t("Indenting-led. Internationally focused.")}
        text={t("Structured commercial services connecting manufacturers, suppliers, buyers and markets across borders.")}
      />
      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow={t("Our business")}
            title={t("Four divisions. One commercial purpose.")}
            text={t("We identify opportunities, align requirements and coordinate commercially viable relationships between relevant trading parties.")}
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
                  <span className="service-kicker">{t(division.subtitle)}</span>
                  <h2>{t(division.title)}</h2>
                  <p>{t(division.text)}</p>
                  <ul>
                    {division.scope.map((item) => (
                      <li key={item}>
                        <Icon name="check" size={17} /> {t(item)}
                      </li>
                    ))}
                  </ul>
                  <Link className="btn btn-primary" to="/contact">
                    {t("Discuss this division")} <Icon name="arrow" size={17} />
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
            eyebrow={t("Who we work with")}
            title={t("Aligned opportunities for suppliers and buyers.")}
          />
          <div className="partner-panels">
            <article>
              <span>{t("For manufacturers & suppliers")}</span>
              <h3>{t("Market access and commercial representation")}</h3>
              <p>
                {t("We welcome international manufacturers and export-oriented enterprises seeking prospective buyers, distribution opportunities and representation in viable international markets.")}
              </p>
              <Link className="text-link" to="/contact">
                {t("Explore representation")} <Icon name="arrow" size={17} />
              </Link>
            </article>
            <article>
              <span>{t("For domestic & international buyers")}</span>
              <h3>{t("Supplier identification and procurement support")}</h3>
              <p>
                {t("We assist importers, distributors, wholesalers, industrial enterprises and institutional buyers in identifying suitable suppliers and coordinating sourcing requirements.")}
              </p>
              <Link className="text-link" to="/contact">
                {t("Submit a sourcing inquiry")} <Icon name="arrow" size={17} />
              </Link>
            </article>
          </div>
        </div>
      </section>
      <section className="section third-country">
        <div className="container editorial-grid">
          <div>
            <span className="eyebrow">{t("Third-country trade")}</span>
            <h2>{t("Commercial relationships beyond bilateral routes.")}</h2>
          </div>
          <div>
            <p className="lead">{t("Our scope is not restricted to any single country.")}</p>
            <p>
              {t("We seek to facilitate direct commercial arrangements between suppliers and buyers in different international markets without requiring goods to physically transit through any single intermediary country, subject to applicable regulations and contractual arrangements.")}
            </p>
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}

export function Products() {
  const { t } = useI18n();
  const [filter, setFilter] = useState("All");
  const filters = [
    "All",
    "Textile",
    "Leather",
    "Food",
    "Fashion",
    "Industrial",
    "Pharmaceutical",
    "Sports",
    "General",
  ];
  const shown =
    filter === "All"
      ? products
      : products.filter((product) => {
          if (filter === "Food") return /Food|Meat|Poultry|Agricultural/i.test(product.title);
          return product.title.toLowerCase().includes(filter.toLowerCase());
        });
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
        eyebrow={t("General trading")}
        title={t("Diversified trading across industries.")}
        text={t("A market-led approach to domestic and international sourcing, wholesale trade, commercial supply and procurement facilitation.")}
      />
      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow={t("Potential areas of trade")}
            title={t("Opportunity driven, not category limited.")}
            text={t("Activities are guided by demand, supplier capability, commercial feasibility and applicable authorizations.")}
          />
          <div className="filter-row" role="group" aria-label={t("Trade category filters")}>
            {filters.map((item) => (
              <button
                className={filter === item ? "active" : ""}
                onClick={() => setFilter(item)}
                key={item}
              >
                {t(item)}
              </button>
            ))}
          </div>
          <div className="product-grid product-grid--all">
            {shown.map((product) => (
              <article className="product-card" key={product.title}>
                <img src={product.image} alt="" />
                <div className="product-shade" />
                <div className="product-copy">
                  <span>{t(product.tag)}</span>
                  <h3>{t(product.title)}</h3>
                  <Link to="/contact">
                    {t("Explore an opportunity")} <Icon name="arrow" size={16} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
          <div className="product-disclaimer">
            <Icon name="shield" />
            <p>
              {t("Product availability and trading activities are subject to commercial feasibility, applicable regulations and required authorizations.")}
            </p>
          </div>
        </div>
      </section>
      <section className="section section--soft">
        <div className="container">
          <SectionHead
            eyebrow={t("Trade & commercial framework")}
            title={t("Structured. Transparent. Commercially focused.")}
            text={t("Transaction responsibilities, payment arrangements, delivery terms and documentation are determined through mutually agreed commercial arrangements.")}
          />
          <div className="framework-grid">
            {framework.map((item, index) => (
              <div key={item}>
                <span>0{index + 1}</span>
                <p>{t(item)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}

export function Contact() {
  const { t } = useI18n();
  return (
    <>
      <PageHero
        eyebrow={t("Contact us")}
        title={t("Let’s connect across borders.")}
        text={t("Contact TS Global Trade for indenting, general trading, export, import, procurement and commercial partnership inquiries.")}
      />
      <section className="section">
        <div className="container contact-layout">
          <aside>
            <SectionHead
              eyebrow={t("Start a conversation")}
              title={t("Tell us about your commercial requirement.")}
              text={t("Manufacturers, exporters, importers, distributors, institutional buyers, OEMs and international trading houses are welcome.")}
            />
            <div className="contact-list">
              <a href={`mailto:${site.email}`}>
                <span>
                  <Icon name="mail" />
                </span>
                <div>
                  <small>{t("Official email")}</small>
                  <strong>{site.email}</strong>
                </div>
              </a>
              <a href={site.linkedin} target="_blank" rel="noreferrer">
                <span>
                  <Icon name="link" />
                </span>
                <div>
                  <small>LinkedIn</small>
                  <strong>TS Global Trade</strong>
                </div>
              </a>
            </div>
            <div className="response-note">
              <span>{t("Commercial process")}</span>
              <p>{t("Requirement review → Sourcing / representation → Commercial coordination")}</p>
            </div>
          </aside>
          <div className="form-panel">
            <h2>{t("Business inquiry form")}</h2>
            <p>{t("Share the product, quantity, origin, destination and commercial requirement.")}</p>
            <ContactForm />
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}

export function NotFound() {
  const { t } = useI18n();
  return (
    <section className="not-found">
      <span className="eyebrow">{t("404 · Route not found")}</span>
      <h1>{t("This trade route doesn’t exist.")}</h1>
      <p>{t("Return to our homepage or start a business inquiry.")}</p>
      <Link className="btn btn-primary btn-large" to="/">
        {t("Return home")} <Icon name="arrow" size={18} />
      </Link>
    </section>
  );
}
