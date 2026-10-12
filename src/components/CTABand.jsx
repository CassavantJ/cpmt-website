import { Link } from "react-router-dom";
import { LuArrowRight } from "react-icons/lu";

// Closing call-to-action panel used at the bottom of most pages.
// primary / secondary: { label, to }
const CTABand = ({ eyebrow = "Let's Talk", title, description, primary, secondary }) => (
  <section style={{ padding: "clamp(64px, 8vw, 112px) 0" }}>
    <div className="container">
      <div className="cta-panel">
        <div className="hero-grid" />
        <div style={{
          position: "absolute",
          top: "-40%",
          left: "50%",
          transform: "translateX(-50%)",
          width: 760,
          height: 760,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(193,32,51,0.32), transparent 62%)",
          pointerEvents: "none",
        }} />
        <div style={{ position: "relative", zIndex: 1, maxWidth: 760, margin: "0 auto" }}>
          <div className="section-label" style={{ color: "#E8475A" }}>{eyebrow}</div>
          <h2 style={{
            fontSize: "clamp(30px, 4.4vw, 52px)",
            fontWeight: 800,
            letterSpacing: "-0.035em",
            lineHeight: 1.1,
            color: "#FAFAFA",
          }}>
            {title}
          </h2>
          {description && (
            <p style={{
              fontSize: 17,
              color: "rgba(250,250,250,0.7)",
              lineHeight: 1.7,
              maxWidth: 580,
              margin: "18px auto 0",
            }}>
              {description}
            </p>
          )}
          {(primary || secondary) && (
            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap", marginTop: 36 }}>
              {primary && (
                <Link to={primary.to} className="cta-primary">
                  {primary.label} <LuArrowRight size={18} />
                </Link>
              )}
              {secondary && (
                <Link to={secondary.to} className="cta-outline cta-on-dark">
                  {secondary.label}
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  </section>
);

export default CTABand;
