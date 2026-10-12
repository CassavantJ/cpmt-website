import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { LuArrowRight } from "react-icons/lu";
import { useTheme } from "../contexts/ThemeContext";
import useDocumentTitle from "../hooks/useDocumentTitle";
import SectionHeader from "../components/SectionHeader";
import CTABand from "../components/CTABand";
import ServiceIcon from "../components/ServiceIcon";
import machineData from "../machines.json";
import serviceData from "../services.json";

const HomePage = ({ isVisible }) => {
  useDocumentTitle();
  const { isDark, t } = useTheme();
  const manufacturers = machineData.manufacturers || {};
  const [hoveredMachine, setHoveredMachine] = useState(null);
  const [hoveredService, setHoveredService] = useState(null);
  const [hoveredCategory, setHoveredCategory] = useState(null);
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

  // Pick at least one machine from each category, then fill remaining slots
  const machines = (() => {
    const allMachines = machineData.machines;
    const cats = [...new Set(allMachines.map(m => m.category))];
    const picked = [];
    const usedSlugs = new Set();
    cats.forEach(cat => {
      const match = allMachines.find(m => m.category === cat);
      if (match) { picked.push(match); usedSlugs.add(match.slug); }
    });
    for (const m of allMachines) {
      if (picked.length >= 6) break;
      if (!usedSlugs.has(m.slug)) { picked.push(m); usedSlugs.add(m.slug); }
    }
    return picked.slice(0, 6);
  })();
  const services = serviceData.services;
  const categories = machineData.categories.filter(c => c.id !== "all");
  const featuredMachine = machineData.machines.find(m => m.slug === "integrex-i-neo");

  // Get a representative machine image for each category
  const categoryImages = {};
  machineData.machines.forEach((m) => {
    if (!categoryImages[m.category]) categoryImages[m.category] = m.image;
  });

  const brands = ["Authorized Mazak Distributor", "Turning", "Swiss", "Vertical Turning", "Vertical Machining", "Horizontal Machining", "5-Axis", "Multi-Tasking", "2D Laser", "3D Laser", "Machine Sales", "Turnkey Solutions", "Automation", "Service & Parts", "Engineering", "Financing", "GSA Contract Holder"];

  const stats = [
    { value: `${machineData.machines.length}+`, label: "Mazak Models" },
    { value: String(categories.length), label: "Machine Categories" },
    { value: "100%", label: "Dedicated Service" },
    { value: "24/7", label: "Service Support" },
  ];

  const tagStyle = {
    padding: "6px 12px",
    background: t.bgTag,
    borderRadius: 6,
    fontSize: 12,
    fontFamily: "'Space Mono', monospace",
    color: t.textSecondary,
  };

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
              Precision{" "}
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
              Built to Perform
            </h1>

            <p style={{
              fontSize: "clamp(17px, 2vw, 21px)",
              color: "rgba(255,255,255,0.75)",
              lineHeight: 1.65,
              maxWidth: 600,
              marginBottom: 40,
              animation: "fadeUp 0.8s ease-out 0.5s both",
            }}>
              Your authorized <img src={manufacturers.Mazak?.logoDark} alt="Mazak" style={{ height: "0.80em", verticalAlign: "middle", display: "inline", margin: "0 2px", position: "relative", top: "-2px" }} /> distributor. Sales, service, automation, and engineering excellence.
            </p>

            <div style={{
              display: "flex",
              gap: 12,
              flexWrap: "wrap",
              animation: "fadeUp 0.8s ease-out 0.65s both",
            }}>
              <Link to="/machines" className="cta-primary">
                Explore Machines <LuArrowRight size={18} />
              </Link>
              <Link to="/contact" className="cta-outline cta-on-dark">
                Get a Quote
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

      {/* ==================== MACHINE CATEGORIES ==================== */}
      <section id="categories" data-animate style={{ padding: "clamp(72px, 9vw, 128px) 0" }}>
        <div className="container" style={reveal("categories")}>
          <SectionHeader
            align="center"
            eyebrow="Machine Categories"
            title={<>Find Your <span className="red-accent">Machine</span></>}
            description="Browse our full lineup by category — from multi-tasking powerhouses to precision turning centers."
          />
          <div className="category-grid">
            {categories.map((cat, i) => {
              const count = machineData.machines.filter(m => m.category === cat.id).length;
              const hovered = hoveredCategory === i;
              return (
                <Link
                  to={`/machines/category/${cat.id}`}
                  key={cat.id}
                  className="category-card"
                  onMouseEnter={() => setHoveredCategory(i)}
                  onMouseLeave={() => setHoveredCategory(null)}
                  style={{
                    textDecoration: "none",
                    color: "inherit",
                    position: "relative",
                    borderRadius: 16,
                    border: `1px solid ${hovered ? t.accentBorder : t.borderPrimary}`,
                    background: t.bgCard,
                    overflow: "hidden",
                    display: "flex",
                    flexDirection: "column",
                    transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
                    transform: hovered ? "translateY(-6px)" : "translateY(0)",
                    boxShadow: hovered ? t.shadowCardHover : t.shadowCard,
                  }}
                >
                  {/* Top accent line */}
                  <div style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: 3,
                    background: "linear-gradient(90deg, #C12033, #E8475A)",
                    opacity: hovered ? 1 : 0,
                    transition: "opacity 0.3s",
                  }} />

                  {/* Machine image area */}
                  <div style={{
                    height: 150,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "24px 16px 4px",
                    position: "relative",
                    background: `radial-gradient(circle at 50% 85%, ${hovered ? t.accentSoft : t.bgSection}, transparent 70%)`,
                    transition: "all 0.4s",
                  }}>
                    <img
                      src={categoryImages[cat.id]}
                      alt={cat.label}
                      loading="lazy"
                      style={{
                        maxHeight: 115,
                        maxWidth: "90%",
                        objectFit: "contain",
                        transition: "transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)",
                        transform: hovered ? "scale(1.08)" : "scale(1)",
                        filter: hovered ? "drop-shadow(0 8px 16px rgba(0,0,0,0.15))" : "none",
                      }}
                    />
                  </div>

                  {/* Content */}
                  <div style={{ padding: "12px 22px 22px", flex: 1, display: "flex", flexDirection: "column" }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, marginBottom: 8 }}>
                      <h3 style={{ fontSize: 19, fontWeight: 700, letterSpacing: -0.3, margin: 0 }}>
                        {cat.label}
                      </h3>
                      <span style={{
                        fontSize: 11,
                        fontFamily: "'Space Mono', monospace",
                        color: "#C12033",
                        background: t.accentSoft,
                        padding: "3px 10px",
                        borderRadius: 20,
                        fontWeight: 700,
                        whiteSpace: "nowrap",
                      }}>
                        {count} {count === 1 ? "model" : "models"}
                      </span>
                    </div>
                    <p style={{ fontSize: 14, color: t.textTertiary, lineHeight: 1.6, margin: 0, flex: 1 }}>
                      {cat.description}
                    </p>
                    <div style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 6,
                      marginTop: 14,
                      fontSize: 14,
                      fontWeight: 600,
                      color: hovered ? "#C12033" : t.textSecondary,
                      transition: "color 0.3s",
                    }}>
                      Explore category
                      <LuArrowRight size={16} style={{ transition: "transform 0.3s", transform: hovered ? "translateX(4px)" : "none" }} />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================== MACHINES PREVIEW ==================== */}
      <section id="machines" data-animate style={{
        padding: "clamp(72px, 9vw, 128px) 0",
        background: t.bgSection,
        borderTop: `1px solid ${t.borderDivider}`,
      }}>
        <div className="container" style={reveal("machines")}>
          <SectionHeader
            eyebrow="Our Inventory"
            title={<>CNC Machine <span className="red-accent">Tools</span></>}
            description="Explore our full range of Mazak machining centers, turning centers, multi-tasking machines, and automation solutions."
            action={<Link to="/machines" className="cta-outline btn-sm">View Full Inventory <LuArrowRight size={16} /></Link>}
          />

          <div className="machines-grid" style={{ display: "grid", gap: 20 }}>
            {machines.map((machine, i) => (
              <Link
                to={`/machines/${machine.manufacturer.toLowerCase()}/${machine.slug}`}
                key={machine.slug}
                className="machine-card"
                onMouseEnter={() => setHoveredMachine(i)}
                onMouseLeave={() => setHoveredMachine(null)}
                style={{
                  textDecoration: "none",
                  color: "inherit",
                  display: "flex",
                  flexDirection: "column",
                  ...reveal("machines", i * 0.08),
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12, marginBottom: 20 }}>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: 11, color: "#C12033", fontFamily: "'Space Mono', monospace", fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", marginBottom: 8 }}>
                      {machine.type}
                    </div>
                    <div style={{ fontSize: 23, fontWeight: 700, letterSpacing: -0.5, lineHeight: 1.2 }}>
                      {machine.name}
                    </div>
                    <div style={{ marginTop: 8 }}>
                      {manufacturers[machine.manufacturer] ? (
                        <img
                          src={isDark ? manufacturers[machine.manufacturer].logoDark : manufacturers[machine.manufacturer].logoLight}
                          alt={machine.manufacturer}
                          style={{ height: 14, width: "auto", opacity: 0.6 }}
                        />
                      ) : (
                        <span style={{ fontSize: 12, color: t.textTertiary }}>{machine.manufacturer}</span>
                      )}
                    </div>
                  </div>
                  <img src={machine.image} alt={machine.name} loading="lazy" style={{ width: "min(150px, 40%)", aspectRatio: "1", objectFit: "contain", flexShrink: 0 }} />
                </div>

                <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 20 }}>
                  <div style={tagStyle}>{machine.specs}</div>
                  <div style={tagStyle}>{machine.speed}</div>
                </div>

                <div style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  paddingTop: 16,
                  marginTop: "auto",
                  borderTop: `1px solid ${t.borderPrimary}`,
                  fontSize: 14,
                  fontWeight: 600,
                  color: hoveredMachine === i ? "#C12033" : t.textSecondary,
                  transition: "color 0.3s",
                }}>
                  View Specifications
                  <LuArrowRight size={18} style={{ color: "#C12033", transition: "transform 0.3s", transform: hoveredMachine === i ? "translateX(4px)" : "none" }} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== FEATURED MACHINE ==================== */}
      <section id="featured" data-animate style={{ padding: "clamp(72px, 9vw, 128px) 0" }}>
        <div className="container" style={reveal("featured")}>
          <div style={{
            display: "flex",
            gap: "clamp(32px, 5vw, 72px)",
            alignItems: "center",
            flexWrap: "wrap",
          }}>
            <div style={{
              flex: "1 1 420px",
              minHeight: 420,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: 32,
              borderRadius: 24,
              border: `1px solid ${t.borderPrimary}`,
              background: `radial-gradient(circle at 50% 70%, ${t.accentSoft}, transparent 65%), ${t.bgSection}`,
            }}>
              <img
                src={featuredMachine.image}
                alt={featuredMachine.name}
                loading="lazy"
                style={{ maxWidth: "100%", maxHeight: 420, objectFit: "contain", filter: "drop-shadow(0 24px 40px rgba(0,0,0,0.18))" }}
              />
            </div>
            <div style={{ flex: "1 1 420px" }}>
              <div className="section-label">Featured Machine</div>
              <div style={{
                fontSize: 12,
                color: t.textTertiary,
                fontFamily: "'Space Mono', monospace",
                letterSpacing: 2,
                textTransform: "uppercase",
                marginBottom: 10,
              }}>
                {featuredMachine.type}
              </div>
              <h2 className="section-title" style={{ marginBottom: 14 }}>
                {featuredMachine.name}
              </h2>
              {featuredMachine.tagline && (
                <p style={{ fontSize: 18, color: "#C12033", fontWeight: 500, marginBottom: 16 }}>
                  {featuredMachine.tagline}
                </p>
              )}
              <p style={{ fontSize: 15, color: t.textSecondary, lineHeight: 1.75, marginBottom: 24 }}>
                {featuredMachine.description}
              </p>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 32 }}>
                <div style={tagStyle}>{featuredMachine.specs}</div>
                <div style={tagStyle}>{featuredMachine.speed}</div>
              </div>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <Link to={`/machines/${featuredMachine.manufacturer.toLowerCase()}/${featuredMachine.slug}`} className="cta-primary">
                  View Specifications <LuArrowRight size={18} />
                </Link>
                <Link to="/contact" className="cta-outline">
                  Request a Quote
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== SERVICES ==================== */}
      <section id="services" data-animate style={{
        padding: "clamp(72px, 9vw, 128px) 0",
        background: t.bgSection,
        borderTop: `1px solid ${t.borderDivider}`,
      }}>
        <div className="container" style={reveal("services")}>
          <SectionHeader
            align="center"
            eyebrow="What We Do"
            title={<>End-to-End <span className="red-accent">Solutions</span></>}
            description="From initial consultation to ongoing support — we're your partner through every step of the manufacturing process."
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

      {/* ==================== CTA ==================== */}
      <CTABand
        eyebrow="Precision Without Compromise"
        title={<>Your manufacturing success is <span style={{ color: "#E8475A" }}>our mission.</span></>}
        description="Partnering with machine shops, job shops, aerospace manufacturers, and production facilities. Factory-trained technicians. Dedicated application engineers. A brand you can trust."
        primary={{ label: "Meet Our Team", to: "/about" }}
        secondary={{ label: "Get in Touch", to: "/contact" }}
      />
    </>
  );
};

export default HomePage;
