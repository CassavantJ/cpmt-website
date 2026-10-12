import { Link } from "react-router-dom";
import { LuPhone, LuMail, LuMapPin, LuArrowRight } from "react-icons/lu";
import { useTheme } from "../contexts/ThemeContext";
import siteConfig from "../siteConfig";

const Footer = () => {
  const { t } = useTheme();

  const columns = [
    {
      title: "Machines",
      links: [
        { label: "All Machines", to: "/machines" },
        { label: "Multi-Tasking", to: "/machines/category/multitasking" },
        { label: "5-Axis", to: "/machines/category/5axis" },
        { label: "Turning Centers", to: "/machines/category/turning" },
        { label: "Vertical Centers", to: "/machines/category/vertical" },
        { label: "Horizontal Centers", to: "/machines/category/horizontal" },
      ],
    },
    {
      title: "Services",
      links: [
        { label: "Machine Sales", to: "/services/machine-sales" },
        { label: "Turnkey Solutions", to: "/services/turnkey-solutions" },
        { label: "Automation", to: "/automation" },
        { label: "Service & Parts", to: "/services/service-and-parts" },
        { label: "Engineering", to: "/services/engineering" },
        { label: "Financing", to: "/services/financing" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About Us", to: "/about" },
        { label: "Industries", to: "/industries" },
        { label: "Support", to: "/support" },
        { label: "Contact", to: "/contact" },
        { label: "Request a Quote", to: "/contact" },
        { label: "Line Card", to: "/line-card" },
      ],
    },
  ];

  const headingStyle = {
    fontFamily: "'Space Mono', monospace",
    fontSize: 11,
    fontWeight: 700,
    letterSpacing: 2,
    textTransform: "uppercase",
    color: t.textPrimary,
    marginBottom: 18,
  };

  const linkStyle = {
    display: "block",
    color: t.textTertiary,
    textDecoration: "none",
    fontSize: 15,
    padding: "6px 0",
    transition: "color 0.2s",
  };
  const linkHandlers = {
    onMouseOver: (e) => (e.currentTarget.style.color = t.textPrimary),
    onMouseOut: (e) => (e.currentTarget.style.color = t.textTertiary),
  };

  const contactItems = [
    { icon: LuPhone, label: siteConfig.phone.label, href: siteConfig.phone.href },
    { icon: LuMail, label: siteConfig.email, href: `mailto:${siteConfig.email}` },
    { icon: LuMapPin, label: siteConfig.location },
  ];

  return (
    <footer style={{
      padding: "72px 0 32px",
      background: t.bgSection,
      borderTop: `1px solid ${t.borderDivider}`,
    }}>
      <div className="container">
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: 40,
          marginBottom: 56,
        }}>
          <div style={{ gridColumn: "span 1", minWidth: 0 }}>
            <Link to="/" aria-label="CPMT home" style={{ display: "inline-block", marginBottom: 18 }}>
              <img src={t.logo} alt="CPMT" style={{ height: 34, width: "auto" }} />
            </Link>
            <p style={{ color: t.textTertiary, fontSize: 14, lineHeight: 1.7, maxWidth: 280 }}>
              Your authorized Mazak distributor for CNC machine tools, automation, and manufacturing solutions.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 18 }}>
              {["Woman-Owned", "GSA Contract Holder"].map((badge) => (
                <span key={badge} style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: 10,
                  fontWeight: 700,
                  letterSpacing: 1,
                  textTransform: "uppercase",
                  color: "#C12033",
                  background: t.accentSoft,
                  border: `1px solid ${t.accentBorder}`,
                  borderRadius: 100,
                  padding: "5px 10px",
                }}>
                  {badge}
                </span>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <div style={headingStyle}>{col.title}</div>
              {col.links.map((link) => (
                <Link key={link.label} to={link.to} style={linkStyle} {...linkHandlers}>
                  {link.label}
                </Link>
              ))}
            </div>
          ))}

          <div>
            <div style={headingStyle}>Get in Touch</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {contactItems.map(({ icon: Icon, label, href }) => {
                const content = (
                  <>
                    <Icon size={16} style={{ color: "#C12033", flexShrink: 0 }} />
                    {label}
                  </>
                );
                const style = { ...linkStyle, display: "flex", alignItems: "center", gap: 10, padding: 0 };
                return href ? (
                  <a key={label} href={href} style={style} {...linkHandlers}>{content}</a>
                ) : (
                  <span key={label} style={style}>{content}</span>
                );
              })}
            </div>
            <Link to="/contact" className="text-link" style={{ marginTop: 20 }}>
              Send us a message <LuArrowRight size={16} />
            </Link>
          </div>
        </div>

        <div style={{
          borderTop: `1px solid ${t.borderPrimary}`,
          paddingTop: 24,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 16,
          fontSize: 13,
          color: t.textTertiary,
        }}>
          <div>© {new Date().getFullYear()} {siteConfig.companyName}, LLC. All rights reserved.</div>
          <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, letterSpacing: 1, textTransform: "uppercase" }}>
            {siteConfig.location}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
