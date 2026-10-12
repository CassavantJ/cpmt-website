import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { LuArrowRight } from "react-icons/lu";
import { useTheme } from "../contexts/ThemeContext";
import useDocumentTitle from "../hooks/useDocumentTitle";
import PageHero from "../components/PageHero";
import CTABand from "../components/CTABand";
import machineData from "../machines.json";

const MachinesPage = ({ isVisible }) => {
  useDocumentTitle("Machine Inventory");
  const { isDark, t } = useTheme();
  const manufacturers = machineData.manufacturers || {};
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get("category") || "all";
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [activeManufacturer, setActiveManufacturer] = useState("all");
  const [hoveredMachine, setHoveredMachine] = useState(null);

  const machines = machineData.machines;
  const categories = machineData.categories;
  const manufacturerNames = [...new Set(machines.map((m) => m.manufacturer))];
  const filteredMachines = machines.filter((m) => {
    const matchCat = activeCategory === "all" || m.category === activeCategory;
    const matchMfg = activeManufacturer === "all" || m.manufacturer === activeManufacturer;
    return matchCat && matchMfg;
  });

  const tagStyle = {
    padding: "6px 12px",
    background: t.bgTag,
    borderRadius: 6,
    fontSize: 12,
    fontFamily: "'Space Mono', monospace",
    color: t.textSecondary,
  };

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Machines", to: "/machines" }, { label: "Inventory" }]}
        eyebrow="Our Inventory"
        title={<>CNC Machine <span className="red-accent">Tools</span></>}
        description="Explore our full range of Mazak machining centers, turning centers, multi-tasking machines, and automation solutions."
      />

      <section id="machines" data-animate style={{ padding: "clamp(40px, 5vw, 64px) 0 0" }}>
        <div className="container" style={{
          opacity: isVisible("machines") ? 1 : 0,
          transform: isVisible("machines") ? "translateY(0)" : "translateY(40px)",
          transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
        }}>
          {/* Filters */}
          <div style={{
            padding: 20,
            borderRadius: 18,
            border: `1px solid ${t.borderPrimary}`,
            background: t.bgSection,
            marginBottom: 32,
            display: "flex",
            flexDirection: "column",
            gap: 14,
          }}>
            {manufacturerNames.length > 1 && (
              <div role="group" aria-label="Filter by brand" style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
                <button
                  type="button"
                  className={`cat-btn ${activeManufacturer === "all" ? "cat-btn-active" : ""}`}
                  aria-pressed={activeManufacturer === "all"}
                  onClick={() => setActiveManufacturer("all")}
                >
                  All Brands
                </button>
                {manufacturerNames.map((name) => (
                  <button
                    key={name}
                    type="button"
                    className={`cat-btn ${activeManufacturer === name ? "cat-btn-active" : ""}`}
                    aria-pressed={activeManufacturer === name}
                    onClick={() => setActiveManufacturer(name)}
                    style={{ display: "flex", alignItems: "center", gap: 8 }}
                  >
                    {manufacturers[name] ? (
                      <img
                        src={isDark || activeManufacturer === name ? manufacturers[name].logoDark : manufacturers[name].logoLight}
                        alt={name}
                        style={{ height: 14, width: "auto" }}
                      />
                    ) : (
                      name
                    )}
                  </button>
                ))}
              </div>
            )}

            <div role="group" aria-label="Filter by category" style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  className={`cat-btn ${activeCategory === cat.id ? "cat-btn-active" : ""}`}
                  aria-pressed={activeCategory === cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div aria-live="polite" style={{ fontSize: 14, color: t.textTertiary, marginBottom: 20 }}>
            Showing <strong style={{ color: t.textPrimary }}>{filteredMachines.length}</strong> {filteredMachines.length === 1 ? "series" : "series"}
          </div>

          {/* Machine grid */}
          <div className="machines-grid" style={{ display: "grid", gap: 20 }}>
            {filteredMachines.map((machine, i) => (
              <Link
                to={`/machines/${machine.manufacturer.toLowerCase()}/${machine.slug}`}
                key={machine.slug}
                className="machine-card"
                onMouseEnter={() => setHoveredMachine(i)}
                onMouseLeave={() => setHoveredMachine(null)}
                style={{ textDecoration: "none", color: "inherit", display: "flex", flexDirection: "column" }}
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

          {filteredMachines.length === 0 && (
            <div style={{ textAlign: "center", padding: "64px 20px", color: t.textTertiary, border: `1px dashed ${t.borderSecondary}`, borderRadius: 18 }}>
              No machines match these filters.{" "}
              <button
                type="button"
                onClick={() => { setActiveCategory("all"); setActiveManufacturer("all"); }}
                style={{ background: "none", border: "none", color: "#C12033", fontWeight: 600, cursor: "pointer", font: "inherit" }}
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>

      <CTABand
        eyebrow="Get a Quote"
        title={<>Found a machine you <span style={{ color: "#E8475A" }}>like?</span></>}
        description="Our team will help you configure it with the right tooling, automation, and financing for your shop."
        primary={{ label: "Request a Quote", to: "/contact?interest=new-machine" }}
        secondary={{ label: "Browse Categories", to: "/machines" }}
      />
    </>
  );
};

export default MachinesPage;
