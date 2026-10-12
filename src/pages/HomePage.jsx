import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { LuArrowRight } from "react-icons/lu";
import { useTheme } from "../contexts/ThemeContext";
import useDocumentTitle from "../hooks/useDocumentTitle";
import SectionHeader from "../components/SectionHeader";
import CTABand from "../components/CTABand";
import ServiceIcon from "../components/ServiceIcon";
import serviceData from "../services.json";

const HomePage = ({ isVisible }) => {
  useDocumentTitle();
  const { t } = useTheme();
  const [hoveredService, setHoveredService] = useState(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const heroImages = [
    "/images/hero-bg-1.png",
    "/images/hero-bg-2.png",
    "/images/hero-bg-3.png",
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroImages.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const services = serviceData.services;
  const serviceProcess = services.find((s) => s.slug === "field-service").process;

  const brands = ["Mazak CNC Service", "Field Service", "Emergency Repair", "Preventive Maintenance", "Genuine OEM Parts", "Spindle Repair & Rebuild", "Remote Diagnostics", "Technical Support", "Engineering", "Training", "Woman-Owned", "GSA Contract Holder"];

  const stats = [
    { value: "24/7", label: "Service Support" },
    { value: "100%", label: "Dedicated Service" },
    { value: "Same-Day", label: "Parts Shipping" },
    { value: "OEM", label: "Genuine Parts" },
  ];

  const reveal = (id, delay = 0) => ({
    opacity: isVisible(id) ? 1 : 0,
    transform: isVisible(id) ? "translateY(0)" : "translateY(32px)",
    transition: `all 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s`,
  });

  return (
    <>
      {/* ==================== HERO ==================== */}
      <section style={{
        position: "relative",
        zIndex: 0,
        minHeight: "100svh",
        display: "flex",
        alignItems: "flex-end",
        overflow: "hidden",
        padding: "140px 0 clamp(28px, 5vw, 56px)",
        background: "#09090B",
      }}>
        {/* Slideshow background images */}
        {heroImages.map((img, i) => (
          <div
            key={img}
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage: `url('${img}')`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
              opacity: activeSlide === i ? 1 : 0,
              transform: activeSlide === i ? "scale(1.04)" : "scale(1)",
              transition: "opacity 1.5s ease-in-out, transform 7s ease-out",
            }}
          />
        ))}

        {/* Overlays for text readability */}
        <div style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(90deg, rgba(9,9,11,0.92) 0%, rgba(9,9,11,0.72) 45%, rgba(9,9,11,0.35) 100%)",
        }} />
        <div style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to bottom, rgba(9,9,11,0.55) 0%, transparent 30%, transparent 60%, rgba(9,9,11,0.85) 100%)",
        }} />
        <div className="hero-grid" style={{ opacity: 0.35 }} />
        <div style={{
          position: "absolute",
          top: "5%",
          left: "-10%",
          width: 700,
          height: 700,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(193,32,51,0.22), transparent 65%)",
          animation: "heroGlow 8s ease-in-out infinite",
          pointerEvents: "none",
        }} />

        <div className="container" style={{ position: "relative", zIndex: 1, width: "100%" }}>
          <div style={{ maxWidth: 860 }}>
            <div style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              padding: "8px 16px 8px 12px",
              borderRadius: 100,
              border: "1px solid rgba(255,255,255,0.16)",
              background: "rgba(255,255,255,0.06)",
              backdropFilter: "blur(8px)",
              fontFamily: "'Space Mono', monospace",
              fontSize: "clamp(10px, 2.6vw, 11px)",
              letterSpacing: "clamp(1px, 0.4vw, 2px)",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.85)",
              marginBottom: 28,
              animation: "fadeUp 0.8s ease-out 0.2s both",
            }}>
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#E8475A", boxShadow: "0 0 0 4px rgba(232,71,90,0.25)" }} />
              Cassavant Precision Machine Tools
            </div>

            <h1 style={{
              fontSize: "clamp(44px, 7.5vw, 100px)",
              fontWeight: 900,
              lineHeight: 0.98,
              letterSpacing: "-0.045em",
              marginBottom: 28,
              animation: "fadeUp 0.8s ease-out 0.35s both",
              color: "#FAFAFA",
            }}>
              Keep Your{" "}
              <span style={{
                background: "linear-gradient(135deg, #E8475A, #C12033)",
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                color: "transparent",
                WebkitTextFillColor: "transparent",
              }}>
                Machines
              </span>
              <br />
              Making Parts
            </h1>

            <p style={{
              fontSize: "clamp(17px, 2vw, 21px)",
              color: "rgba(255,255,255,0.75)",
              lineHeight: 1.65,
              maxWidth: 600,
              marginBottom: 40,
              animation: "fadeUp 0.8s ease-out 0.5s both",
            }}>
              Factory-trained service, genuine parts, and expert support for your <img src="/images/manufacturers/mazak-light.svg" alt="Mazak" style={{ height: "0.80em", verticalAlign: "middle", display: "inline", margin: "0 2px", position: "relative", top: "-2px" }} /> CNC machines.
            </p>

            <div style={{
              display: "flex",
              gap: 12,
              flexWrap: "wrap",
              animation: "fadeUp 0.8s ease-out 0.65s both",
            }}>
              <Link to="/contact?interest=service" className="cta-primary">
                Request Service <LuArrowRight size={18} />
              </Link>
              <Link to="/services" className="cta-outline cta-on-dark">
                Our Services
              </Link>
            </div>
          </div>

          <div style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 24,
            marginTop: "clamp(48px, 9vh, 104px)",
            animation: "fadeUp 0.8s ease-out 0.85s both",
          }}>
            <div className="hero-stats" style={{ flex: "1 1 560px", maxWidth: 900 }}>
              {stats.map((s) => (
                <div key={s.label}>
                  <div style={{
                    fontFamily: "'Space Mono', monospace",
                    fontSize: "clamp(24px, 3vw, 34px)",
                    fontWeight: 700,
                    color: "#FAFAFA",
                    lineHeight: 1.1,
                  }}>
                    {s.value}
                  </div>
                  <div style={{ fontSize: 12, color: "rgba(255,255,255,0.55)", letterSpacing: 1.5, textTransform: "uppercase", fontFamily: "'Space Mono', monospace", marginTop: 6 }}>
                    {s.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Slide indicators */}
            <div style={{ display: "flex", gap: 8 }}>
              {heroImages.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setActiveSlide(i)}
                  aria-label={`Show background image ${i + 1}`}
                  aria-current={activeSlide === i}
                  style={{
                    width: activeSlide === i ? 32 : 10,
                    height: 10,
                    borderRadius: 5,
                    border: "none",
                    background: activeSlide === i ? "#C12033" : "rgba(255,255,255,0.35)",
                    cursor: "pointer",
                    transition: "all 0.4s ease",
                    padding: 0,
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== BRAND MARQUEE ==================== */}
      <section aria-label="What we offer" style={{
        borderBottom: `1px solid ${t.borderDivider}`,
        padding: "22px 0",
        overflow: "hidden",
        background: t.bgSection,
      }}>
        <div style={{ display: "flex", overflow: "hidden" }}>
          <div className="brand-scroll">
            {[...brands, ...brands].map((b, i) => (
              <span key={i} style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 13,
                fontWeight: 700,
                color: t.textTertiary,
                letterSpacing: 3,
                textTransform: "uppercase",
                display: "flex",
                alignItems: "center",
                gap: 60,
              }}>
                {b}
                <span style={{ color: "#C12033", fontSize: 8 }}>◆</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== SERVICES ==================== */}
      <section id="services" data-animate style={{ padding: "clamp(72px, 9vw, 128px) 0" }}>
        <div className="container" style={reveal("services")}>
          <SectionHeader
            align="center"
            eyebrow="What We Do"
            title={<>Complete Machine <span className="red-accent">Service</span></>}
            description="From emergency repairs to preventive maintenance, parts, and training — we keep your machines running so you can keep shipping parts."
          />

          <div className="services-grid" style={{ display: "grid", gap: 20 }}>
            {services.map((svc, i) => (
              <Link
                to={`/services/${svc.slug}`}
                key={svc.slug}
                className="service-card"
                onMouseEnter={() => setHoveredService(i)}
                onMouseLeave={() => setHoveredService(null)}
                style={{
                  textDecoration: "none",
                  color: "inherit",
                  padding: 0,
                  display: "flex",
                  flexDirection: "column",
                  ...reveal("services", i * 0.06),
                }}
              >
                <div style={{ height: 190, position: "relative" }}>
                  <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
                    <img
                      src={svc.image}
                      alt=""
                      loading="lazy"
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        transition: "transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)",
                        transform: hoveredService === i ? "scale(1.06)" : "scale(1)",
                      }}
                    />
                    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, transparent 40%, rgba(0,0,0,0.45) 100%)" }} />
                  </div>
                  <div className="icon-badge icon-badge-solid" style={{ position: "absolute", left: 24, bottom: -24 }}>
                    <ServiceIcon slug={svc.slug} size={22} />
                  </div>
                </div>

                <div style={{ padding: "40px 24px 24px", display: "flex", flexDirection: "column", flex: 1 }}>
                  <h3 style={{ fontSize: 20, fontWeight: 700, letterSpacing: -0.3, marginBottom: 10 }}>
                    {svc.title}
                  </h3>
                  <p style={{ color: t.textTertiary, fontSize: 14, lineHeight: 1.7, flex: 1 }}>
                    {svc.desc}
                  </p>
                  <div className="text-link" style={{ marginTop: 18 }}>
                    Learn More
                    <LuArrowRight size={16} style={{ transform: hoveredService === i ? "translateX(4px)" : "none" }} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== HOW SERVICE WORKS ==================== */}
      <section id="process" data-animate style={{
        padding: "clamp(64px, 8vw, 104px) 0",
        background: t.bgSection,
        borderTop: `1px solid ${t.borderDivider}`,
        borderBottom: `1px solid ${t.borderDivider}`,
      }}>
        <div className="container" style={{ maxWidth: 1300, ...reveal("process") }}>
          <SectionHeader
            align="center"
            eyebrow="How It Works"
            title={<>Back in Production, <span className="red-accent">Fast</span></>}
            description="When a machine goes down, here's how we get you running again."
          />

          <div
            className="process-timeline"
            style={{ gridTemplateColumns: `repeat(${serviceProcess.length}, 1fr)` }}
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

            {serviceProcess.map((step, i) => (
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

          <div style={{ textAlign: "center", marginTop: 56 }}>
            <Link to="/support" className="cta-outline">
              Visit Support Center <LuArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* ==================== CTA ==================== */}
      <CTABand
        eyebrow="Precision Without Compromise"
        title={<>Your uptime is <span style={{ color: "#E8475A" }}>our mission.</span></>}
        description="Partnering with machine shops, job shops, aerospace manufacturers, and production facilities. Factory-trained technicians. Dedicated application engineers. Service you can trust."
        primary={{ label: "Request Service", to: "/contact?interest=service" }}
        secondary={{ label: "Meet Our Team", to: "/about" }}
      />
    </>
  );
};

export default HomePage;
