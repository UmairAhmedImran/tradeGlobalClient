import { Icon } from "./Icon";
import { site } from "../site";

export function OfficeLocation({ compact = false }: { compact?: boolean }) {
  return (
    <section className={`section office-section ${compact ? "office-section--compact" : ""}`}>
      <div className="container office-grid">
        <div className="office-copy">
          <span className="eyebrow">Physical business presence</span>
          <h2>Visit our office</h2>
          <p>
            Meet with TS Global Trade in Karachi to discuss indenting, sourcing, procurement and
            international commercial cooperation.
          </p>
          <div className="office-address">
            <Icon name="pin" />
            <div>
              <small>Head office</small>
              <strong>{site.address}</strong>
            </div>
          </div>
          <a
            className="btn btn-primary btn-large"
            href={site.mapsUrl}
            target="_blank"
            rel="noreferrer"
          >
            Get directions <Icon name="arrow" size={18} />
          </a>
        </div>
        <div className="office-map">
          <iframe
            title="TS Global Trade office location"
            src={site.mapEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <span className="map-label">
            <img src="/images/ts-logo-mark.png" alt="" />
            TS Global Trade · Karachi
          </span>
        </div>
      </div>
    </section>
  );
}
