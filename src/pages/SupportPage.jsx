import { useState } from "react";
import { Link } from "react-router-dom";
import {
  LuArrowRight, LuPhone, LuMail, LuPackage, LuWrench, LuShieldCheck,
  LuClipboardCheck, LuHeadset, LuGraduationCap, LuBot, LuSend, LuFileText,
} from "react-icons/lu";
import { useTheme } from "../contexts/ThemeContext";
import useDocumentTitle from "../hooks/useDocumentTitle";
import siteConfig from "../siteConfig";
import PageHero from "../components/PageHero";
import SectionHeader from "../components/SectionHeader";
import CTABand from "../components/CTABand";

const SupportPage = ({ isVisible }) => {
  useDocumentTitle("Support");
  const { t } = useTheme();
  const [hoveredCard, setHoveredCard] = useState(null);

  const contactChannels = [
    { icon: LuPhone, label: "24/7 Service Hotline", value: siteConfig.serviceHotline.label, href: siteConfig.serviceHotline.href, sub: "Emergency & after-hours support" },
    { icon: LuMail, label: "Service Email", value: siteConfig.serviceEmail, href: `mailto:${siteConfig.serviceEmail}`, sub: "Submit requests & documentation" },
    { icon: LuPackage, label: "Parts Department", value: siteConfig.partsPhone.label, href: siteConfig.partsPhone.href, sub: "Orders, quotes & availability" },
  ];

  const supportCategories = [
    {
      icon: LuWrench,
      title: "Machine Servicing",
      image: "/images/support/machine-servicing.jpeg",
      description: "When your machines need service, our factory-trained Mazak technicians provide fast response times and expert diagnostics. We minimize your downtime so you can get back to production.",
      features: [
        "Factory-trained Mazak service engineers",
        "On-site and remote diagnostics",
        "Emergency breakdown response",
        "Mechanical, electrical, and CNC repairs",
      ],
      cta: "Request Service",
      ctaLink: "/contact?interest=service",
    },
    {
      icon: LuPackage,
      title: "Parts & Accessories",
      image: "/images/support/parts-accessories.png",
      description: "We stock genuine Mazak OEM parts for fast delivery. Critical parts orders placed before noon ship same day, keeping your machines running with the right components.",
      features: [
        "Genuine Mazak OEM parts",
        "Same-day shipping on critical orders",
        "Tooling and workholding accessories",
        "Spindle components and drives",
      ],
      cta: "Order Parts",
      ctaLink: "/contact",
    },
    {
      icon: LuShieldCheck,
      title: "Preventive Maintenance",
      image: "/images/support/preventive-maintenance.jpg",
      description: "Avoid unplanned downtime with custom preventive maintenance programs. Our technicians create a tailored schedule based on your machines, run time, and production demands.",
      features: [
        "Custom PM schedules per machine",
        "Inspection checklists and reports",
        "Fluid analysis and wear monitoring",
        "Extend machine life and accuracy",
      ],
      cta: "Schedule PM",
      ctaLink: "/contact?interest=service",
    },
    {
      icon: LuClipboardCheck,
      title: "Warranty Registration",
      image: "/images/support/warranty-registration.webp",
      description: "Register your new Mazak machine to activate your warranty coverage. Quick and easy process that ensures you're protected from day one.",
      features: [
        "Fast online registration process",
        "Full warranty coverage activation",
        "Maintenance schedule setup",
        "Access to technical resources",
      ],
      cta: "Register Machine",
      ctaLink: "/contact",
    },
  ];

  const quickLinks = [
    { icon: LuSend, label: "Submit Service Request", desc: "Need a repair? Get a technician scheduled.", to: "/contact?interest=service" },
    { icon: LuHeadset, label: "Technical Support", desc: "Troubleshooting help from our engineering team.", to: "/contact?interest=service" },
    { icon: LuGraduationCap, label: "Training Programs", desc: "Operator and programmer training for your team.", to: "/services/turnkey-solutions" },
    { icon: LuBot, label: "Automation Consultation", desc: "Explore automation options for your shop.", to: "/services/automation" },
  ];

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Support" }]}
        eyebrow="Customer Support"
        title={<>We're Here to <span className="red-accent">Keep You Running</span></>}
        description="From emergency repairs to preventive maintenance, our factory-trained team delivers the support you need to maximize uptime and productivity."
        actions={
          <>
            <Link to="/contact?interest=service" className="cta-primary">
              Submit Service Request <LuArrowRight size={18} />
            </Link>
            <a href={siteConfig.serviceHotline.href} className="cta-outline">
              <LuPhone size={18} /> Call 24/7 Hotline
            </a>
          </>
        }
      />

      {/* ==================== CONTACT CHANNELS ==================== */}
      <section style={{ padding: "clamp(40px, 5vw, 64px) 0 0" }}>
        <div className="container">
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
            gap: 16,
          }}>
            {contactChannels.map(({ icon: Icon, label, value, href, sub }) => (
              <a
                key={label}
                href={href}
                className="service-card"
                style={{ padding: "22px 24px", display: "flex", alignItems: "center", gap: 18, textDecoration: "none", color: "inherit" }}
              >
                <div className="icon-badge"><Icon size={22} /></div>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontFamily: "'Space Mono', monospace", fontSize: 11, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", color: "#C12033", marginBottom: 4 }}>
                    {label}
                  </div>
                  <div style={{ fontSize: 19, fontWeight: 700, overflowWrap: "anywhere" }}>{value}</div>
                  <div style={{ fontSize: 13, color: t.textTertiary, marginTop: 2 }}>{sub}</div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== SUPPORT CATEGORIES ==================== */}
      <section id="support" data-animate style={{ padding: "clamp(64px, 8vw, 104px) 0" }}>
        <div className="container" style={{
          opacity: isVisible("support") ? 1 : 0,
          transform: isVisible("support") ? "translateY(0)" : "translateY(40px)",
          transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
        }}>
          <SectionHeader
            eyebrow="Support Services"
            title={<>Everything Your Machines <span className="red-accent">Need</span></>}
          />
          <div className="support-grid" style={{ display: "grid", gap: 24 }}>
            {supportCategories.map((cat, i) => {
              const Icon = cat.icon;
              const hovered = hoveredCard === i;
              return (
                <div
                  key={cat.title}
                  onMouseEnter={() => setHoveredCard(i)}
                  onMouseLeave={() => setHoveredCard(null)}
                  style={{
                    borderRadius: 20,
                    border: `1px solid ${hovered ? t.accentBorder : t.borderPrimary}`,
                    background: t.bgCard,
                    transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
                    boxShadow: hovered ? t.shadowCardHover : t.shadowCard,
                    transform: hovered ? "translateY(-4px)" : "translateY(0)",
                    display: "flex",
                    flexDirection: "column",
                    overflow: "hidden",
                  }}
                >
                  <div style={{ height: 240, overflow: "hidden", position: "relative" }}>
                    <img
                      src={cat.image}
                      alt=""
                      loading="lazy"
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        transition: "transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)",
                        transform: hovered ? "scale(1.05)" : "scale(1)",
                      }}
                    />
                    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, transparent 30%, rgba(0,0,0,0.5) 100%)" }} />
                  </div>

                  <div style={{ padding: "28px", display: "flex", flexDirection: "column", flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 14 }}>
                      <div className="icon-badge"><Icon size={22} /></div>
                      <h3 style={{ fontSize: 22, fontWeight: 700, letterSpacing: -0.5 }}>
                        {cat.title}
                      </h3>
                    </div>
                    <p style={{ color: t.textSecondary, fontSize: 15, lineHeight: 1.7, marginBottom: 20 }}>
                      {cat.description}
                    </p>
                    <ul className="two-col-grid" style={{ listStyle: "none", margin: "0 0 26px", gap: 10, flex: 1, alignContent: "start" }}>
                      {cat.features.map((f) => (
                        <li key={f} style={{ fontSize: 14, color: t.textTertiary, display: "flex", alignItems: "flex-start", gap: 10, lineHeight: 1.5 }}>
                          <span style={{ width: 6, height: 6, borderRadius: 2, background: "#C12033", marginTop: 8, flexShrink: 0 }} />
                          {f}
                        </li>
                      ))}
                    </ul>
                    <Link to={cat.ctaLink} className="cta-outline btn-sm" style={{ alignSelf: "flex-start" }}>
                      {cat.cta} <LuArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================== QUICK LINKS ==================== */}
      <section style={{
        padding: "clamp(64px, 8vw, 104px) 0",
        background: t.bgSection,
        borderTop: `1px solid ${t.borderDivider}`,
        borderBottom: `1px solid ${t.borderDivider}`,
      }}>
        <div className="container" style={{ maxWidth: 1100 }}>
          <SectionHeader
            align="center"
            eyebrow="Quick Access"
            title={<>How Can We <span className="red-accent">Help?</span></>}
          />
          <div className="two-col-grid">
            {quickLinks.map(({ icon: Icon, label, desc, to }) => (
              <Link
                key={label}
                to={to}
                className="service-card"
                style={{ display: "flex", alignItems: "center", gap: 18, padding: "20px 22px", textDecoration: "none", color: "inherit" }}
              >
                <div className="icon-badge"><Icon size={22} /></div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 3 }}>{label}</div>
                  <div style={{ fontSize: 14, color: t.textTertiary, lineHeight: 1.5 }}>{desc}</div>
                </div>
                <LuArrowRight size={20} style={{ color: "#C12033", flexShrink: 0 }} />
              </Link>
            ))}
          </div>

          {/* Resources */}
          <div style={{ textAlign: "center", marginTop: 56 }}>
            <div className="section-label">Resources</div>
            <div>
              <Link
                to="/line-card"
                className="service-card"
                style={{ display: "inline-flex", alignItems: "center", gap: 16, padding: "18px 26px", textDecoration: "none", color: "inherit", textAlign: "left" }}
              >
                <div className="icon-badge"><LuFileText size={22} /></div>
                <div>
                  <div style={{ fontSize: 16, fontWeight: 700 }}>CPMT Line Card</div>
                  <div style={{ fontSize: 13, color: t.textTertiary }}>Products, services & industries overview</div>
                </div>
                <LuArrowRight size={20} style={{ color: "#C12033", marginLeft: 8 }} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CTABand
        eyebrow="We've Got Your Back"
        title={<>Need support <span style={{ color: "#E8475A" }}>right now?</span></>}
        description="Whether it's an emergency breakdown or a scheduled maintenance visit, our team is ready to help. Contact us anytime."
        primary={{ label: "Contact Support", to: "/contact?interest=service" }}
        secondary={{ label: "View Service Plans", to: "/services/service-and-parts" }}
      />
    </>
  );
};

export default SupportPage;
