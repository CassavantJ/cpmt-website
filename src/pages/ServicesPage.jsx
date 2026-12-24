import { useState } from "react";
import { Link } from "react-router-dom";
import { LuArrowRight } from "react-icons/lu";
import { useTheme } from "../contexts/ThemeContext";
import useDocumentTitle from "../hooks/useDocumentTitle";
import PageHero from "../components/PageHero";
import CTABand from "../components/CTABand";
import ServiceIcon from "../components/ServiceIcon";
import serviceData from "../services.json";

const ServicesPage = ({ isVisible }) => {
  useDocumentTitle("Services");
  const { t } = useTheme();
  const [hoveredService, setHoveredService] = useState(null);

  const services = serviceData.services;

  return (
    <>
      <PageHero
        video="cut"
        breadcrumbs={[{ label: "Services" }]}
        eyebrow="What We Do"
        title={<>Complete Machine <span className="red-accent">Service</span></>}
        description="From emergency repairs to preventive maintenance and genuine parts — everything you need to keep your machines productive."
        actions={
          <>
            <Link to="/contact?interest=service" className="cta-primary">Request Service <LuArrowRight size={18} /></Link>
            <Link to="/support" className="cta-outline cta-on-dark">Customer Support</Link>
          </>
        }
      />

      <section id="services" data-animate style={{ padding: "clamp(64px, 8vw, 112px) 0 0" }}>
        <div className="container">
          <div className="services-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20 }}>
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
                  opacity: isVisible("services") ? 1 : 0,
                  transform: isVisible("services") ? "translateY(0)" : "translateY(30px)",
                  transition: `all 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${i * 0.06}s`,
                }}
              >
                <div style={{ height: 210, position: "relative" }}>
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

                <div style={{ padding: "40px 24px 26px", display: "flex", flexDirection: "column", flex: 1 }}>
                  <h2 style={{ fontSize: 21, fontWeight: 700, letterSpacing: -0.3, marginBottom: 10 }}>
                    {svc.title}
                  </h2>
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

      <CTABand
        eyebrow="Get Started"
        title={<>Not sure where to <span style={{ color: "#E8475A" }}>start?</span></>}
        description="Tell us about your machine and what's going on — we'll point you to the right service."
        primary={{ label: "Contact Us", to: "/contact" }}
        secondary={{ label: "Visit Support", to: "/support" }}
      />
    </>
  );
};

export default ServicesPage;
