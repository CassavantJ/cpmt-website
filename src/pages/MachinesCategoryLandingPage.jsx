import { useState } from "react";
import { Link } from "react-router-dom";
import { LuArrowRight } from "react-icons/lu";
import { useTheme } from "../contexts/ThemeContext";
import useDocumentTitle from "../hooks/useDocumentTitle";
import PageHero from "../components/PageHero";
import CTABand from "../components/CTABand";
import machineData from "../machines.json";

const MachinesCategoryLandingPage = ({ isVisible }) => {
  useDocumentTitle("Machines");
  const { t } = useTheme();
  const [hoveredCategory, setHoveredCategory] = useState(null);

  const categories = machineData.categories.filter((c) => c.id !== "all");

  // Get a representative machine image for each category
  const categoryImages = {};
  machineData.machines.forEach((m) => {
    if (!categoryImages[m.category]) categoryImages[m.category] = m.image;
  });

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Machines" }]}
        eyebrow="Our Inventory"
        title={<>CNC Machine <span className="red-accent">Categories</span></>}
        description="Browse our full lineup by category — from multi-tasking powerhouses to precision turning centers and laser cutting systems."
        actions={
          <>
            <Link to="/machines/inventory" className="cta-primary">View Full Inventory <LuArrowRight size={18} /></Link>
            <Link to="/contact" className="cta-outline">Request a Quote</Link>
          </>
        }
      />

      <section id="machine-categories" data-animate style={{ padding: "clamp(64px, 8vw, 104px) 0 0" }}>
        <div className="container category-grid" style={{
          opacity: isVisible("machine-categories") ? 1 : 0,
          transform: isVisible("machine-categories") ? "translateY(0)" : "translateY(40px)",
          transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
        }}>
          {categories.map((cat, i) => {
            const count = machineData.machines.filter((m) => m.category === cat.id).length;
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
                  borderRadius: 18,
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
                  height: 180,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "28px 20px 8px",
                  background: `radial-gradient(circle at 50% 85%, ${hovered ? t.accentSoft : t.bgSection}, transparent 70%)`,
                  transition: "all 0.4s",
                }}>
                  <img
                    src={categoryImages[cat.id]}
                    alt={cat.label}
                    loading="lazy"
                    style={{
                      maxHeight: 140,
                      maxWidth: "90%",
                      objectFit: "contain",
                      transition: "transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)",
                      transform: hovered ? "scale(1.08)" : "scale(1)",
                      filter: hovered ? "drop-shadow(0 8px 16px rgba(0,0,0,0.15))" : "none",
                    }}
                  />
                </div>

                {/* Content */}
                <div style={{ padding: "12px 24px 24px", flex: 1, display: "flex", flexDirection: "column" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, marginBottom: 8 }}>
                    <h2 style={{ fontSize: 20, fontWeight: 700, letterSpacing: -0.3, margin: 0 }}>
                      {cat.label}
                    </h2>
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
                      {count} series
                    </span>
                  </div>
                  <p style={{ fontSize: 14, color: t.textTertiary, lineHeight: 1.6, margin: 0, flex: 1 }}>
                    {cat.description}
                  </p>
                  <div style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    marginTop: 16,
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
      </section>

      <CTABand
        eyebrow="Need Guidance?"
        title={<>Not sure which machine <span style={{ color: "#E8475A" }}>fits your work?</span></>}
        description="Share your parts, materials, and volumes — our application engineers will recommend the right configuration."
        primary={{ label: "Talk to an Engineer", to: "/contact" }}
        secondary={{ label: "View Full Inventory", to: "/machines/inventory" }}
      />
    </>
  );
};

export default MachinesCategoryLandingPage;
