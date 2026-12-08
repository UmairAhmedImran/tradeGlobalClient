import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router";
import { Icon } from "./Icon";
import { site } from "../site";
import { InquiryModal } from "./Forms";
import { BrandLoader, ScrollExperience } from "./Experience";
import { languages, useI18n } from "../i18n";

const nav = [
  ["/", "Home"],
  ["/about", "About Us"],
  ["/services", "Business Divisions"],
  ["/products", "General Trading"],
  ["/contact", "Contact"],
] as const;

function Brand({ light = false }: { light?: boolean }) {
  const { t } = useI18n();
  return (
    <Link
      to="/"
      className={`brand ${light ? "brand--light" : ""}`}
      aria-label={`${site.name} home`}
    >
      <img className="brand-mark" src="/images/ts-logo-mark.png" alt="" />
      <span className="brand-words">
        <strong>TS GLOBAL</strong>
        <b>TRADE</b>
        <small>{t(site.tagline)}</small>
      </span>
    </Link>
  );
}

function LanguagePicker() {
  const { lang, setLang, t } = useI18n();
  return (
    <label className="lang-picker" aria-label={t("Language")}>
      <Icon name="globe" size={16} />
      <select value={lang} onChange={(e) => setLang(e.target.value as typeof lang)}>
        {languages.map((l) => (
          <option key={l.code} value={l.code}>
            {l.native}
          </option>
        ))}
      </select>
    </label>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { t } = useI18n();
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 24);
    handler();
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);
  return (
    <header className={`header ${scrolled ? "header--scrolled" : ""}`}>
      <div className="container header-inner">
        <Brand />
        <button
          className="menu-button"
          onClick={() => setOpen(!open)}
          aria-label={t("Toggle navigation")}
          aria-expanded={open}
        >
          <Icon name={open ? "close" : "menu"} />
        </button>
        <nav className={`nav ${open ? "nav--open" : ""}`} aria-label={t("Main navigation")}>
          <div className="nav-links">
            {nav.map(([to, label]) => (
              <NavLink key={to} to={to} end={to === "/"}>
                {t(label)}
              </NavLink>
            ))}
          </div>
          <div className="nav-actions">
            <LanguagePicker />
            <Link className="btn btn-primary" to="/contact">
              {t("Request a Quote")} <Icon name="arrow" size={17} />
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  const { t } = useI18n();
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Brand light />
          <p>
            {t(
              "An international indenting, general trading and cross-border sourcing enterprise connecting businesses across global markets.",
            )}
          </p>
        </div>
        <div>
          <h3>{t("Company")}</h3>
          {nav.slice(1).map(([to, label]) => (
            <Link key={to} to={to}>
              {t(label)}
            </Link>
          ))}
        </div>
        <div>
          <h3>{t("Capabilities")}</h3>
          <Link to="/services">{t("International indenting")}</Link>
          <Link to="/services">{t("Export development")}</Link>
          <Link to="/services">{t("Import & procurement")}</Link>
          <Link to="/products">{t("General trading")}</Link>
        </div>
        <div>
          <h3>{t("Contact")}</h3>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
}

export function Layout() {
  const location = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location.pathname]);
  return (
    <>
      <BrandLoader />
      <ScrollExperience />
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
      <InquiryModal />
    </>
  );
}
