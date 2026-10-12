import { useState } from "react";
import { Link } from "react-router-dom";
import { useTheme } from "../contexts/ThemeContext";
import serviceData from "../services.json";

const ServicesPage = ({ isVisible }) => {
  const { t } = useTheme();
  const [hoveredService, setHoveredService] = useState(null);

  const services = serviceData.services;

  return (
    <section id="services" data-animate style={{
      padding: "140px clamp(24px, 5vw, 80px) clamp(80px, 10vw, 140px)",
      background: t.bgSection,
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
          <p style={{ color: t.textTertiary, maxWidth: 540, margin: "16px auto 0", fontSize: 16, lineHeight: 1.7 }}>
            From emergency repairs to preventive maintenance, parts, and training — everything you need to keep your machines productive.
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
  );
};

export default ServicesPage;
