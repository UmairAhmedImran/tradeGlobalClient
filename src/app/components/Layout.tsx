import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router";
import { Icon } from "./Icon";
import { site, waUrl } from "../site";
import { InquiryModal } from "./Forms";
import { BrandLoader, ScrollExperience } from "./Experience";

const nav = [
  ["/", "Home"],
  ["/about", "About Us"],
  ["/services", "Business Divisions"],
  ["/products", "General Trading"],
  ["/markets", "Global Markets"],
  ["/contact", "Contact"],
];

function Brand({ light = false }: { light?: boolean }) {
  return (
    <Link
      to="/"
      className={`brand ${light ? "brand--light" : ""}`}
      aria-label={`${site.name} home`}
    >
      <img className="brand-mark" src="/images/ts-logo-mark.png" alt="" />
      <span className="brand-words">
        <strong>GLOBAL</strong>
        <b>TRADE</b>
        <small>{site.tagline}</small>
      </span>
    </Link>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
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
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          <Icon name={open ? "close" : "menu"} />
        </button>
        <nav className={`nav ${open ? "nav--open" : ""}`} aria-label="Main navigation">
          <div className="nav-links">
            {nav.map(([to, label]) => (
              <NavLink key={to} to={to} end={to === "/"}>
                {label}
              </NavLink>
            ))}
          </div>
          <div className="nav-actions">
            <a className="btn btn-quiet" href={waUrl()} target="_blank" rel="noreferrer">
              WhatsApp Us
            </a>
            <Link className="btn btn-primary" to="/contact">
              Request a Quote <Icon name="arrow" size={17} />
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Brand light />
          <p>
            An international indenting, general trading and cross-border sourcing enterprise
            headquartered in Karachi, Pakistan.
          </p>
          <a className="footer-wa" href={waUrl()} target="_blank" rel="noreferrer">
            <Icon name="phone" size={18} /> Start a WhatsApp conversation
          </a>
        </div>
        <div>
          <h3>Company</h3>
          {nav.slice(1).map(([to, label]) => (
            <Link key={to} to={to}>
              {label}
            </Link>
          ))}
        </div>
        <div>
          <h3>Capabilities</h3>
          <Link to="/services">International indenting</Link>
          <Link to="/services">Export development</Link>
          <Link to="/services">Import & procurement</Link>
          <Link to="/products">General trading</Link>
        </div>
        <div>
          <h3>Contact</h3>
          <p>{site.email}</p>
          <p>{site.phoneDisplay}</p>
          <p>{site.address}</p>
          <a href={site.mapsUrl} target="_blank" rel="noreferrer">
            View office location
          </a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </span>
        <span>{site.tagline}</span>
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
      <a
        className="floating-wa"
        href={waUrl()}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with us on WhatsApp"
      >
        <Icon name="phone" size={25} />
        <span>WhatsApp</span>
      </a>
      <InquiryModal />
    </>
  );
}
