import { useParams, Link } from "react-router-dom";
import { LuArrowRight, LuCircleCheck } from "react-icons/lu";
import { useTheme } from "../contexts/ThemeContext";
import useDocumentTitle from "../hooks/useDocumentTitle";
import Breadcrumbs from "../components/Breadcrumbs";
import CTABand from "../components/CTABand";
import ServiceIcon from "../components/ServiceIcon";
import NotFoundPage from "./NotFoundPage";
import serviceData from "../services.json";

const ServiceDetailPage = () => {
  const { t } = useTheme();
  const { slug } = useParams();

  const service = serviceData.services.find((s) => s.slug === slug);
  useDocumentTitle(service ? service.title : "Service Not Found");

  if (!service) {
    return (
      <NotFoundPage
        title="Service not found"
        message="The service you're looking for doesn't exist or may have been removed."
        backLink={{ label: "Back to All Services", to: "/services" }}
      />
    );
  }

  // Other services for the "Explore More" section
  const otherServices = serviceData.services.filter((s) => s.slug !== slug);

  return (
    <>
      {/* ==================== HERO ==================== */}
      <section style={{
        padding: "128px 0 clamp(56px, 7vw, 96px)",
        position: "relative",
        overflow: "hidden",
      }}>
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div style={{ animation: "fadeUp 0.6s ease-out 0.05s both" }}>
            <Breadcrumbs items={[{ label: "Services", to: "/services" }, { label: service.title }]} />
          </div>

          {/* Service hero image with title overlay */}
          <div style={{
            borderRadius: 24,
            overflow: "hidden",
            position: "relative",
            minHeight: "clamp(320px, 42vw, 520px)",
            display: "flex",
            alignItems: "flex-end",
            animation: "fadeUp 0.6s ease-out 0.1s both",
            background: "#09090B",
          }}>
            {service.image && (
              <img
                src={service.detailImage || service.image}
                alt=""
                style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
              />
            )}
            <div style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(to top, rgba(9,9,11,0.92) 0%, rgba(9,9,11,0.55) 45%, rgba(9,9,11,0.1) 100%)",
            }} />
            <div style={{ position: "relative", padding: "clamp(28px, 5vw, 56px)", maxWidth: 900 }}>
              <div className="icon-badge icon-badge-solid" style={{ marginBottom: 20 }}>
                <ServiceIcon slug={service.slug} size={22} />
              </div>
              <h1 style={{
                fontSize: "clamp(38px, 6vw, 72px)",
                fontWeight: 900,
                letterSpacing: "-0.04em",
                lineHeight: 1.02,
                color: "#FAFAFA",
              }}>
                {service.title}
              </h1>
              {service.tagline && (
                <p style={{
                  fontSize: "clamp(17px, 2vw, 22px)",
                  color: "rgba(255,255,255,0.78)",
                  marginTop: 12,
                  lineHeight: 1.4,
                  fontWeight: 500,
                }}>
                  {service.tagline}
                </p>
              )}
            </div>
          </div>

          <div style={{
            display: "flex",
            gap: "clamp(40px, 6vw, 80px)",
            alignItems: "flex-start",
            flexWrap: "wrap",
            marginTop: "clamp(40px, 5vw, 64px)",
            animation: "fadeUp 0.6s ease-out 0.2s both",
          }}>
            {/* Content */}
            <div style={{ flex: "1 1 480px" }}>
              <div className="section-label">Overview</div>
              <p style={{
                fontSize: "clamp(17px, 1.6vw, 19px)",
                color: t.textSecondary,
                lineHeight: 1.8,
                marginBottom: 36,
                maxWidth: 680,
              }}>
                {service.description}
              </p>

              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <Link to="/contact" className="cta-primary">
                  Get Started <LuArrowRight size={18} />
                </Link>
                <Link to="/contact" className="cta-outline">
                  Ask a Question
                </Link>
              </div>
            </div>

            {/* What's included */}
            <div style={{
              flex: "1 1 340px",
              background: t.bgSection,
              borderRadius: 20,
              border: `1px solid ${t.borderPrimary}`,
              padding: "clamp(24px, 3vw, 36px)",
            }}>
              <h2 style={{
                fontSize: 12,
                fontWeight: 700,
                marginBottom: 20,
                fontFamily: "'Space Mono', monospace",
                letterSpacing: 2,
                textTransform: "uppercase",
                color: "#C12033",
              }}>
                What's Included
              </h2>
              <ul className="check-list">
                {service.features.map((feature) => (
                  <li key={feature}>
                    <LuCircleCheck size={18} />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== HOW IT WORKS ==================== */}
      {service.process && service.process.length > 0 && (
        <section style={{
          padding: "clamp(64px, 8vw, 104px) 0",
          background: t.bgSection,
          borderTop: `1px solid ${t.borderDivider}`,
          borderBottom: `1px solid ${t.borderDivider}`,
        }}>
          <div className="container" style={{ maxWidth: 1300 }}>
            <div style={{ textAlign: "center", marginBottom: 56 }}>
              <div className="section-label">How It Works</div>
              <h2 className="section-title">
                Our <span className="red-accent">Process</span>
              </h2>
              <p className="section-desc" style={{ marginLeft: "auto", marginRight: "auto" }}>
                A proven approach from start to finish.
              </p>
            </div>

            <div
              className="process-timeline"
              style={{ gridTemplateColumns: `repeat(${service.process.length}, 1fr)` }}
            >
              {/* Connecting line */}
              <div className="process-line" style={{
                position: "absolute",
                top: 28,
                left: "calc(12.5% + 20px)",
                right: "calc(12.5% + 20px)",
                height: 2,
                background: "linear-gradient(90deg, #C1203366, #C1203322)",
                zIndex: 0,
              }} />

              {service.process.map((step, i) => (
                <div
                  key={step.step}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    textAlign: "center",
                    position: "relative",
                    zIndex: 1,
                    padding: "0 12px",
                  }}
                >
                  <div style={{
                    width: 56,
                    height: 56,
                    borderRadius: "50%",
                    background: i === 0 ? "#C12033" : t.bgCard,
                    border: "2px solid #C12033",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 18,
                    fontWeight: 700,
                    color: i === 0 ? "#FFFFFF" : "#C12033",
                    fontFamily: "'Space Mono', monospace",
                    marginBottom: 24,
                    boxShadow: `0 0 0 6px ${t.bgSection}`,
                  }}>
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 10, letterSpacing: -0.3 }}>
                    {step.step}
                  </h3>
                  <p style={{ fontSize: 14, color: t.textTertiary, lineHeight: 1.7, maxWidth: 240, margin: 0 }}>
                    {step.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ==================== EXPLORE MORE SERVICES ==================== */}
      <section style={{ padding: "clamp(64px, 8vw, 104px) 0 0" }}>
        <div className="container">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 16, marginBottom: 32 }}>
            <h2 className="section-title" style={{ fontSize: "clamp(26px, 3.4vw, 40px)" }}>
              Explore More <span className="red-accent">Services</span>
            </h2>
            <Link to="/services" className="text-link">
              All services <LuArrowRight size={16} />
            </Link>
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 300px), 1fr))",
            gap: 16,
          }}>
            {otherServices.map((svc) => (
              <Link
                key={svc.slug}
                to={`/services/${svc.slug}`}
                className="service-card"
                style={{ textDecoration: "none", color: "inherit", padding: 20, display: "flex", gap: 16, alignItems: "flex-start" }}
              >
                <div className="icon-badge">
                  <ServiceIcon slug={svc.slug} size={22} />
                </div>
                <div>
                  <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 6, letterSpacing: -0.3 }}>
                    {svc.title}
                  </h3>
                  <p style={{ color: t.textTertiary, fontSize: 13, lineHeight: 1.6, margin: 0 }}>
                    {svc.desc}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTABand
        eyebrow="Get Started"
        title={<>Ready to get started with <span style={{ color: "#E8475A" }}>{service.title}?</span></>}
        description="Our team is ready to discuss your requirements and build a solution that fits your shop."
        primary={{ label: "Contact Us", to: "/contact" }}
        secondary={{ label: "View All Services", to: "/services" }}
      />
    </>
  );
};

export default ServiceDetailPage;
