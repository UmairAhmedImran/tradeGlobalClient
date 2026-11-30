import { useEffect, useState } from "react";
import { useLocation } from "react-router";

export function ScrollExperience() {
  const [progress, setProgress] = useState(0);
  const location = useLocation();

  useEffect(() => {
    const update = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(total > 0 ? (window.scrollY / total) * 100 : 0);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [location.pathname]);

  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>(
      ".section, .trust-strip, .cta-section, .service-detail-list article",
    );
    nodes.forEach((node) => node.classList.add("reveal"));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal--visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -35px" },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [location.pathname]);

  return <div className="scroll-progress" style={{ transform: `scaleX(${progress / 100})` }} />;
}

export function BrandLoader() {
  const [loading, setLoading] = useState(() => document.readyState !== "complete");
  useEffect(() => {
    if (!loading) return;
    const done = () => setLoading(false);
    window.addEventListener("load", done);
    return () => window.removeEventListener("load", done);
  }, [loading]);
  if (!loading) return null;
  return (
    <div className="brand-loader" aria-label="Loading website">
      <img src="/images/ts-logo-mark.png" alt="" />
      <strong>GLOBAL TRADE</strong>
      <span>INDENTING&nbsp;&nbsp;|&nbsp;&nbsp;EXPORT&nbsp;&nbsp;|&nbsp;&nbsp;IMPORT</span>
      <i />
    </div>
  );
}
