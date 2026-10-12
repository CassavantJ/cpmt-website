import { useState } from "react";
import { Link } from "react-router-dom";
import { LuArrowRight, LuCircleCheck } from "react-icons/lu";
import { useTheme } from "../contexts/ThemeContext";
import useDocumentTitle from "../hooks/useDocumentTitle";
import PageHero from "../components/PageHero";
import CTABand from "../components/CTABand";

const IndustriesPage = ({ isVisible }) => {
  useDocumentTitle("Industries");
  const { t } = useTheme();
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const industries = [
    {
      name: "Aerospace",
      icon: "✈",
      stat: "AS9100",
      image: "/images/industries/aerospace.png",
      description: "From turbine blades to structural components, aerospace manufacturing demands extreme precision and traceability. We keep your multi-tasking and 5-axis machines holding the tight tolerances flight-critical parts require — with documented service your quality system can rely on.",
      highlights: ["5-axis & multi-tasking machine service", "Documented service reports", "Complex alloy application support", "Preventive maintenance programs"],
    },
    {
      name: "Automotive",
      icon: "🏎",
      stat: "IATF 16949",
      image: "/images/industries/automotive.png",
      description: "High-volume production with zero-defect expectations. Whether you're machining engine blocks, transmission housings, or EV components, every hour of downtime counts. Our service team keeps your turning and machining centers running at the cycle times and consistency automotive suppliers demand.",
      highlights: ["24/7 emergency breakdown response", "Preventive maintenance programs", "Cycle time optimization", "Same-day critical parts shipping"],
    },
    {
      name: "Medical",
      icon: "⚕",
      stat: "ISO 13485",
      image: "/images/industries/medical.png",
      description: "Implants, surgical instruments, and diagnostic equipment require surfaces and tolerances that leave no margin for error. We keep your machines maintained and accurate so they meet the stringent demands of the medical device industry.",
      highlights: ["Inspection checklists & reports", "Accuracy-focused maintenance", "Surface finish troubleshooting", "Application engineering support"],
    },
    {
      name: "Defense & Government",
      icon: "🛡",
      stat: "ITAR",
      image: "/images/industries/defense.png",
      description: "Mission-critical components for land, sea, and air platforms. We help defense contractors keep the machines that cut hard metals and complex geometries running reliably — and as a GSA contract holder, we make service easy to procure.",
      highlights: ["GSA contract holder", "Hard metal application support", "5-axis machine service", "Spindle repair & rebuild"],
    },
    {
      name: "Energy & Oil/Gas",
      icon: "⚡",
      stat: "API",
      image: "/images/industries/energy.png",
      description: "From downhole tools to turbine components, the energy sector runs large parts, tough materials, and 24/7 production schedules — and that's hard on machines. Our technicians keep heavy-duty turning and milling equipment up and running.",
      highlights: ["24/7 emergency service hotline", "Heavy-duty machine repair", "Spindle repair & rebuild", "Preventive maintenance programs"],
    },
    {
      name: "Semiconductors",
      icon: "🔬",
      stat: "ISO 14644",
      image: "/images/industries/semiconductors.png",
      description: "Semiconductor manufacturing equipment demands ultra-precise components with mirror-like surface finishes and tight tolerances — from vacuum chamber components to wafer handling assemblies. We keep the high-speed machining and Swiss-type turning equipment that makes them precise and productive.",
      highlights: ["Accuracy-focused maintenance", "Surface finish troubleshooting", "High-speed machine service", "Application engineering support"],
    },
    {
      name: "General Manufacturing",
      icon: "🏭",
      stat: "ISO 9001",
      image: "/images/industries/general.png",
      description: "Job shops and contract manufacturers need versatility, quick changeovers, and reliable uptime. Our service, parts, and training help general manufacturers get the most from their machining and turning centers and stay competitive.",
      highlights: ["Field service & repair", "Genuine OEM parts", "Operator & programmer training", "Technical support"],
    },
  ];

  const anchorId = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-");

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Industries" }]}
        eyebrow="Industries We Serve"
        title={<>Precision Solutions for <span className="red-accent">Every Sector</span></>}
        description="We understand that every industry has unique manufacturing challenges — from the materials you cut to the certifications you carry. Our service and engineering expertise is tailored to keep your machines meeting your exact requirements."
        actions={<Link to="/contact" className="cta-primary">Request Information <LuArrowRight size={18} /></Link>}
      >
        {/* Jump links to each industry */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 40, animation: "fadeUp 0.7s ease-out 0.45s both" }}>
          {industries.map((ind) => (
            <a key={ind.name} href={`#${anchorId(ind.name)}`} className="cat-btn" style={{ textDecoration: "none" }}>
              {ind.name}
            </a>
          ))}
        </div>
      </PageHero>

      {/* ==================== INDUSTRY SECTIONS ==================== */}
      <section id="industries" data-animate style={{ padding: "clamp(64px, 8vw, 112px) 0 0" }}>
        <div className="container" style={{
          opacity: isVisible("industries") ? 1 : 0,
          transform: isVisible("industries") ? "translateY(0)" : "translateY(40px)",
          transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
          display: "flex",
          flexDirection: "column",
          gap: "clamp(24px, 4vw, 40px)",
        }}>
          {industries.map((ind, i) => {
            const isReversed = i % 2 === 1;
            const isHovered = hoveredIndex === i;

            return (
              <article
                key={ind.name}
                id={anchorId(ind.name)}
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
                style={{
                  scrollMarginTop: 100,
                  display: "flex",
                  flexDirection: isReversed ? "row-reverse" : "row",
                  gap: "clamp(28px, 5vw, 64px)",
                  alignItems: "center",
                  padding: "clamp(16px, 2vw, 24px)",
                  borderRadius: 24,
                  border: `1px solid ${isHovered ? t.accentBorder : t.borderPrimary}`,
                  background: t.bgCard,
                  transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
                  boxShadow: isHovered ? t.shadowCardHover : t.shadowCard,
                  flexWrap: "wrap",
                }}
              >
                {/* Industry image */}
                <div style={{
                  flex: "1 1 360px",
                  minHeight: 300,
                  alignSelf: "stretch",
                  borderRadius: 16,
                  overflow: "hidden",
                  position: "relative",
                }}>
                  <img
                    src={ind.image}
                    alt=""
                    loading="lazy"
                    style={{
                      position: "absolute",
                      inset: 0,
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      transition: "transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
                      transform: isHovered ? "scale(1.05)" : "scale(1)",
                    }}
                  />
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, transparent 50%, rgba(0,0,0,0.45) 100%)" }} />
                  <div style={{
                    position: "absolute",
                    bottom: 16,
                    left: 16,
                    fontFamily: "'Space Mono', monospace",
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: 2,
                    color: "#FFFFFF",
                    textTransform: "uppercase",
                    background: "rgba(193,32,51,0.9)",
                    padding: "6px 12px",
                    borderRadius: 8,
                  }}>
                    {ind.stat}
                  </div>
                </div>

                {/* Content */}
                <div style={{ flex: "1 1 420px", padding: "clamp(8px, 2vw, 24px)" }}>
                  <div style={{
                    fontFamily: "'Space Mono', monospace",
                    fontSize: 12,
                    color: t.textTertiary,
                    letterSpacing: 2,
                    marginBottom: 10,
                  }}>
                    {String(i + 1).padStart(2, "0")} / {String(industries.length).padStart(2, "0")}
                  </div>
                  <h2 style={{
                    fontSize: "clamp(28px, 3vw, 40px)",
                    fontWeight: 800,
                    letterSpacing: "-0.03em",
                    marginBottom: 16,
                    lineHeight: 1.15,
                  }}>
                    {ind.name}
                  </h2>
                  <p style={{ color: t.textSecondary, fontSize: 16, lineHeight: 1.8, marginBottom: 24 }}>
                    {ind.description}
                  </p>

                  <ul className="check-list two-col-grid" style={{ marginBottom: 28, gap: 12 }}>
                    {ind.highlights.map((h) => (
                      <li key={h}>
                        <LuCircleCheck size={18} />
                        {h}
                      </li>
                    ))}
                  </ul>

                  <Link to="/contact" className="cta-outline btn-sm">
                    Explore Solutions <LuArrowRight size={16} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <CTABand
        eyebrow="Your Industry, Our Expertise"
        title={<>Don't see your industry? <span style={{ color: "#E8475A" }}>We can help.</span></>}
        description="Our technicians and application engineers work across dozens of sectors. Whatever you're machining, we'll keep your shop running."
        primary={{ label: "Talk to an Engineer", to: "/contact" }}
        secondary={{ label: "View Services", to: "/services" }}
      />
    </>
  );
};

export default IndustriesPage;
