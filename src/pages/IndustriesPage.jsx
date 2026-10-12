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
      description: "From turbine blades to structural components, aerospace manufacturing demands extreme precision and traceability. Our Mazak multi-tasking and 5-axis machines deliver the tight tolerances and complex geometries required for flight-critical parts.",
      highlights: ["AS9100 certified workflows", "5-axis simultaneous machining", "Complex alloy expertise (titanium, Inconel)", "Full traceability & documentation"],
    },
    {
      name: "Automotive",
      icon: "🏎",
      stat: "IATF 16949",
      image: "/images/industries/automotive.png",
      description: "High-volume production with zero-defect expectations. Whether you're machining engine blocks, transmission housings, or EV components, our turning and machining centers deliver the cycle times and consistency automotive suppliers demand.",
      highlights: ["IATF 16949 compliance support", "High-volume production cells", "Automated loading & unloading", "Statistical process control"],
    },
    {
      name: "Medical",
      icon: "⚕",
      stat: "ISO 13485",
      image: "/images/industries/medical.png",
      description: "Implants, surgical instruments, and diagnostic equipment require surfaces and tolerances that leave no margin for error. Our precision machining solutions meet the stringent demands of the medical device industry.",
      highlights: ["ISO 13485 compatible processes", "Micro-machining capabilities", "Biocompatible material expertise", "Cleanroom-ready surface finishes"],
    },
    {
      name: "Defense & Government",
      icon: "🛡",
      stat: "ITAR",
      image: "/images/industries/defense.png",
      description: "Mission-critical components for land, sea, and air platforms. Our machines handle the hard metals, complex geometries, and security requirements that defense contractors face every day.",
      highlights: ["ITAR registered & compliant", "Hard metal machining", "Large-envelope 5-axis capability", "Secure supply chain support"],
    },
    {
      name: "Energy & Oil/Gas",
      icon: "⚡",
      stat: "API",
      image: "/images/industries/energy.png",
      description: "From downhole tools to turbine components, the energy sector requires machines that can handle large parts, tough materials, and 24/7 production schedules. Our heavy-duty turning and milling solutions are built for the job.",
      highlights: ["API standard compliance", "Large-part turning capacity", "Heavy-duty cutting performance", "Automation for lights-out operation"],
    },
    {
      name: "Semiconductors",
      icon: "🔬",
      stat: "ISO 14644",
      image: "/images/industries/semiconductors.png",
      description: "Semiconductor manufacturing equipment demands ultra-precise components with mirror-like surface finishes and sub-micron tolerances. Our high-speed machining centers and Swiss-type turning machines produce the critical parts that keep fabs running — from vacuum chamber components to wafer handling assemblies.",
      highlights: ["Ultra-precision surface finishes", "High-speed aluminum machining", "Cleanroom-compatible components", "Complex multi-feature parts in single setup"],
    },
    {
      name: "General Manufacturing",
      icon: "🏭",
      stat: "ISO 9001",
      image: "/images/industries/general.png",
      description: "Job shops and contract manufacturers need versatility, quick changeovers, and reliable uptime. Our full range of Mazak machining centers and turning centers helps general manufacturers stay competitive and profitable.",
      highlights: ["ISO 9001 quality systems", "Quick-change tooling solutions", "Flexible automation options", "Training & application support"],
    },
  ];

  const anchorId = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-");

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Industries" }]}
        eyebrow="Industries We Serve"
        title={<>Precision Solutions for <span className="red-accent">Every Sector</span></>}
        description="We understand that every industry has unique manufacturing challenges — from the materials you cut to the certifications you carry. Our Mazak machines and engineering expertise are tailored to meet your exact requirements."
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
        description="Our application engineers work across dozens of sectors. Whatever you're machining, we'll find the right Mazak solution for your shop."
        primary={{ label: "Talk to an Engineer", to: "/contact" }}
        secondary={{ label: "View Machines", to: "/machines" }}
      />
    </>
  );
};

export default IndustriesPage;
