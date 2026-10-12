import { Link } from "react-router-dom";
import { LuArrowLeft, LuArrowRight } from "react-icons/lu";
import { useTheme } from "../contexts/ThemeContext";
import useDocumentTitle from "../hooks/useDocumentTitle";

const NotFoundPage = ({
  title = "Page not found",
  message = "The page you're looking for doesn't exist or may have moved.",
  backLink = { label: "Back to Home", to: "/" },
}) => {
  useDocumentTitle(title);
  const { t } = useTheme();

  return (
    <section className="page-hero" style={{ minHeight: "80vh", display: "flex", alignItems: "center", borderBottom: "none" }}>
      <div className="hero-grid" />
      <div className="container" style={{ position: "relative", zIndex: 1, textAlign: "center" }}>
        <div style={{
          fontFamily: "'Space Mono', monospace",
          fontSize: "clamp(72px, 14vw, 160px)",
          fontWeight: 700,
          lineHeight: 1,
          color: "#C12033",
          letterSpacing: "-0.05em",
          marginBottom: 16,
        }}>
          404
        </div>
        <h1 style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 800, letterSpacing: "-0.03em", marginBottom: 14 }}>
          {title}
        </h1>
        <p style={{ color: t.textSecondary, fontSize: 17, lineHeight: 1.7, maxWidth: 480, margin: "0 auto 36px" }}>
          {message}
        </p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <Link to={backLink.to} className="cta-primary">
            <LuArrowLeft size={18} /> {backLink.label}
          </Link>
          <Link to="/contact" className="cta-outline">
            Contact Us <LuArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default NotFoundPage;
