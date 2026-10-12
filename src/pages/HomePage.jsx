import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useTheme } from "../contexts/ThemeContext";
import serviceData from "../services.json";

const HomePage = ({ isVisible }) => {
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

  return (
    <>
      {/* ==================== HERO ==================== */}
      <section style={{
        position: "relative",
        zIndex: 0,
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        padding: "120px 48px 80px",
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
              transition: "opacity 1.5s ease-in-out",
            }}
          />
        ))}

        {/* Dark overlay for text readability */}
        <div style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to bottom, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.55) 50%, rgba(0,0,0,0.8) 100%)",
        }} />

        <div className="hero-grid" style={{ opacity: 0.4 }} />

        <div style={{
          position: "absolute",
          top: "10%",
          right: "15%",
          width: 500,
          height: 500,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(232,55,42,0.15), transparent 70%)",
          animation: "heroGlow 6s ease-in-out infinite",
          pointerEvents: "none",
        }} />
        <div style={{
          position: "absolute",
          bottom: "20%",
          left: "10%",
          width: 400,
          height: 400,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(26,108,255,0.1), transparent 70%)",
          animation: "heroGlow 8s ease-in-out infinite 2s",
          pointerEvents: "none",
        }} />

        <div style={{ textAlign: "center", maxWidth: 1000, position: "relative", zIndex: 1 }}>
          <div style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 8,
            animation: "fadeUp 0.8s ease-out 0.2s both",
            marginBottom: 16,
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ height: 1, width: 32, background: "rgba(255,255,255,0.3)" }} />
              <img src="/images/CPMTLogoLight.svg" alt="CPMT" style={{ height: 28, width: "auto", opacity: 0.85 }} />
              <div style={{ height: 1, width: 32, background: "rgba(255,255,255,0.3)" }} />
            </div>
            <span style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: 10,
              letterSpacing: 3,
              textTransform: "uppercase",
              color: "#E8475A",
            }}>
              Cassavant Precision Machine Tools
            </span>
          </div>

          <h1 style={{
            fontSize: "clamp(44px, 7vw, 92px)",
            fontWeight: 900,
            lineHeight: 1.02,
            letterSpacing: "-3px",
            marginBottom: 28,
            animation: "fadeUp 0.8s ease-out 0.4s both",
            color: "#FAFAFA",
          }}>
            Keep Your{" "}
            <span style={{
              background: "linear-gradient(135deg, #C12033, #E8475A)",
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
            color: "rgba(255,255,255,0.7)",
            lineHeight: 1.7,
            maxWidth: 600,
            margin: "0 auto 44px",
            animation: "fadeUp 0.8s ease-out 0.6s both",
          }}>
            Factory-trained service, genuine parts, and expert support for your <img src="/images/manufacturers/mazak-light.svg" alt="Mazak" style={{ height: "0.80em", verticalAlign: "middle", display: "inline", margin: "0 2px", position: "relative", top: "-2px" }} /> CNC machines.
          </p>

          <div style={{
            display: "flex",
            gap: 16,
            justifyContent: "center",
            flexWrap: "wrap",
            animation: "fadeUp 0.8s ease-out 0.8s both",
          }}>
            <Link to="/contact" className="cta-primary">
              Request Service →
            </Link>
            <Link to="/services" className="cta-outline" style={{
              borderColor: "rgba(255,255,255,0.3)",
              color: "#FAFAFA",
            }}>
              Our Services
            </Link>
          </div>

          <div style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "clamp(20px, 3vw, 32px)",
            marginTop: 80,
            animation: "fadeUp 0.8s ease-out 1s both",
          }}>
            {[stats.slice(0, 3), stats.slice(3)].map((row, ri) => (
              <div key={ri} style={{
                display: "flex",
                justifyContent: "center",
                gap: "clamp(40px, 8vw, 100px)",
                ...(ri === 0 ? { paddingLeft: "clamp(20px, 4vw, 50px)" } : {}),
              }}>
                {row.map((s, i) => (
                  <div key={i} className="stat-block" style={{ textAlign: "center" }}>
                    <div style={{
                      fontFamily: "'Space Mono', monospace",
                      fontSize: "clamp(30px, 4vw, 44px)",
                      fontWeight: 700,
                      color: "#C12033",
                      marginBottom: 4,
                    }}>
                      {s.value}
                    </div>
                    <div style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", letterSpacing: 1, textTransform: "uppercase", fontFamily: "'Space Mono', monospace" }}>
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* Slide indicators */}
          <div style={{
            display: "flex",
            gap: 10,
            justifyContent: "center",
            marginTop: 40,
            animation: "fadeUp 0.8s ease-out 1.2s both",
          }}>
            {heroImages.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveSlide(i)}
                style={{
                  width: activeSlide === i ? 28 : 8,
                  height: 8,
                  borderRadius: 4,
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
      </section>

      {/* ==================== BRAND MARQUEE ==================== */}
      <section style={{
        borderTop: `1px solid ${t.borderDivider}`,
        borderBottom: `1px solid ${t.borderDivider}`,
        padding: "32px 0",
        overflow: "hidden",
        background: t.bgSection,
      }}>
        <div style={{ display: "flex", overflow: "hidden" }}>
          <div className="brand-scroll">
            {[...brands, ...brands].map((b, i) => (
              <span key={i} style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 14,
                fontWeight: 700,
                color: t.textSubtle,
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
      <section id="services" data-animate style={{
        padding: "clamp(80px, 10vw, 140px) clamp(24px, 5vw, 80px)",
      }}>
        <div style={{
          maxWidth: 1600,
          margin: "0 auto",
          opacity: isVisible("services") ? 1 : 0,
          transform: isVisible("services") ? "translateY(0)" : "translateY(40px)",
          transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
        }}>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <div className="section-label">What We Do</div>
            <h2 style={{ fontSize: "clamp(34px, 5vw, 56px)", fontWeight: 800, letterSpacing: -2 }}>
              Complete Machine <span style={{ color: "#C12033" }}>Service</span>
            </h2>
            <p style={{ color: t.textTertiary, maxWidth: 500, margin: "16px auto 0", fontSize: 15, lineHeight: 1.7 }}>
              From emergency repairs to preventive maintenance, parts, and training — we keep your machines running so you can keep shipping parts.
            </p>
          </div>

          <div className="services-grid" style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 20,
          }}>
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
                  position: "relative",
                  overflow: "hidden",
                  padding: 0,
                  opacity: isVisible("services") ? 1 : 0,
                  transform: isVisible("services") ? "translateY(0)" : "translateY(30px)",
                  transition: `all 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${i * 0.08}s`,
                }}
              >
                {/* Service image */}
                <div style={{
                  height: 200,
                  overflow: "hidden",
                  position: "relative",
                }}>
                  <img
                    src={svc.image}
                    alt={svc.title}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      transition: "transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)",
                      transform: hoveredService === i ? "scale(1.08)" : "scale(1)",
                    }}
                  />
                  <div style={{
                    position: "absolute",
                    inset: 0,
                    background: "linear-gradient(to bottom, transparent 40%, rgba(0,0,0,0.5) 100%)",
                  }} />
                </div>

                {/* Content */}
                <div style={{ padding: "20px 24px 24px" }}>
                  <h3 style={{ fontSize: 20, fontWeight: 700, letterSpacing: -0.3, margin: "0 0 14px" }}>
                    {svc.title}
                  </h3>
                  <p style={{ color: t.textTertiary, fontSize: 14, lineHeight: 1.7, margin: 0 }}>
                    {svc.desc}
                  </p>
                  <div style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    marginTop: 16,
                    fontSize: 13,
                    color: svc.color,
                    fontWeight: 600,
                  }}>
                    Learn More
                    <span style={{
                      transition: "transform 0.3s",
                      transform: hoveredService === i ? "translateX(4px)" : "translateX(0)",
                    }}>→</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== HOW SERVICE WORKS ==================== */}
      <section id="process" data-animate style={{
        padding: "clamp(60px, 8vw, 100px) clamp(24px, 5vw, 80px)",
        background: t.bgSection,
      }}>
        <div style={{
          maxWidth: 1300,
          margin: "0 auto",
          opacity: isVisible("process") ? 1 : 0,
          transform: isVisible("process") ? "translateY(0)" : "translateY(40px)",
          transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
        }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <div className="section-label">How It Works</div>
            <h2 style={{ fontSize: "clamp(30px, 4vw, 48px)", fontWeight: 800, letterSpacing: -1.5 }}>
              Back in Production, <span style={{ color: "#C12033" }}>Fast</span>
            </h2>
            <p style={{ color: t.textTertiary, maxWidth: 540, margin: "16px auto 0", fontSize: 16, lineHeight: 1.7 }}>
              When a machine goes down, here's how we get you running again.
            </p>
          </div>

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
              background: "linear-gradient(90deg, #C1203340, #C1203320)",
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
                  background: t.bgCard,
                  border: "2px solid #C12033",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 20,
                  fontWeight: 700,
                  color: "#C12033",
                  fontFamily: "'Space Mono', monospace",
                  marginBottom: 24,
                  boxShadow: `0 0 0 6px ${t.bgSection}`,
                }}>
                  {i + 1}
                </div>
                <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 10, letterSpacing: -0.3 }}>
                  {step.step}
                </h3>
                <p style={{ fontSize: 13, color: t.textTertiary, lineHeight: 1.7, maxWidth: 220, margin: 0 }}>
                  {step.detail}
                </p>
              </div>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: 56 }}>
            <Link to="/support" className="cta-outline">
              Visit Support Center →
            </Link>
          </div>
        </div>
      </section>

      {/* ==================== CTA / ABOUT BAND ==================== */}
      <section id="about" data-animate style={{
        padding: "clamp(80px, 10vw, 120px) clamp(24px, 5vw, 80px)",
        background: t.ctaGradient,
      }}>
        <div style={{
          maxWidth: 1000,
          margin: "0 auto",
          textAlign: "center",
          opacity: isVisible("about") ? 1 : 0,
          transform: isVisible("about") ? "translateY(0)" : "translateY(40px)",
          transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
        }}>
          <div className="section-label">
            Precision Without Compromise
          </div>
          <h2 style={{ fontSize: "clamp(32px, 5vw, 56px)", fontWeight: 800, letterSpacing: -1.5, lineHeight: 1.15, marginBottom: 20 }}>
            Your uptime is{" "}
            <span style={{ color: "#C12033" }}>our mission.</span>
          </h2>
          <p style={{ fontSize: 18, color: t.textSecondary, lineHeight: 1.7, maxWidth: 640, margin: "0 auto 36px" }}>
            Partnering with machine shops, job shops, aerospace manufacturers, and production facilities. Factory-trained technicians. Dedicated application engineers. Service you can trust.
          </p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <Link to="/about" className="cta-primary">
              Meet Our Team →
            </Link>
            <Link to="/contact" className="cta-outline">
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default HomePage;
