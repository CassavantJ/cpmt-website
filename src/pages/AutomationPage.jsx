import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { LuArrowRight } from "react-icons/lu";
import { useTheme } from "../contexts/ThemeContext";
import useDocumentTitle from "../hooks/useDocumentTitle";
import PageHero from "../components/PageHero";
import CTABand from "../components/CTABand";
import automationData from "../automation.json";
import machineData from "../machines.json";

const AutomationPage = ({ isVisible }) => {
  useDocumentTitle("Automation");
  const { isDark, t } = useTheme();
  const manufacturers = machineData.manufacturers || {};
  const [hoveredCard, setHoveredCard] = useState(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const paramCategory = searchParams.get("category");
  const validCategory = automationData.categories.some(c => c.id === paramCategory);
  const [activeCategory, setActiveCategory] = useState(validCategory ? paramCategory : "machining");

  useEffect(() => {
    if (validCategory && paramCategory !== activeCategory) {
      setActiveCategory(paramCategory);
    }
  }, [paramCategory]);

  const categories = automationData.categories;
  const currentCategory = categories.find(c => c.id === activeCategory);
  const currentProducts = automationData.products.filter(p =>
    Array.isArray(p.category) ? p.category.includes(activeCategory) : p.category === activeCategory
  );

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Automation" }]}
        eyebrow="Manufacturing Automation"
        title={<>Automation <span className="red-accent">Systems</span></>}
        description="From compact collaborative robots to full-scale flexible manufacturing systems — purpose-built automation designed to integrate seamlessly with Mazak CNC machine tools."
        actions={<Link to="/contact?interest=automation" className="cta-primary">Talk to an Automation Specialist <LuArrowRight size={18} /></Link>}
      />

      {/* Category Tabs */}
      <section id="automation-tabs" data-animate className="container" style={{ paddingTop: "clamp(40px, 5vw, 64px)" }}>
        <div style={{
          opacity: isVisible("automation-tabs") ? 1 : 0,
          transform: isVisible("automation-tabs") ? "translateY(0)" : "translateY(20px)",
          transition: "all 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.1s",
        }}>
          <div className="automation-tabs" role="tablist" aria-label="Automation categories" style={{
            display: "flex",
            gap: 4,
            overflowX: "auto",
            borderBottom: `1px solid ${t.borderPrimary}`,
            paddingBottom: 0,
          }}>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat.id}
                onClick={() => { setActiveCategory(cat.id); setSearchParams({ category: cat.id }, { replace: true }); setHoveredCard(null); }}
                style={{
                  padding: "14px 20px",
                  fontSize: 15,
                  fontFamily: "'Outfit', sans-serif",
                  fontWeight: activeCategory === cat.id ? 700 : 500,
                  color: activeCategory === cat.id ? "#C12033" : t.textSecondary,
                  background: "none",
                  border: "none",
                  borderBottom: activeCategory === cat.id ? "2px solid #C12033" : "2px solid transparent",
                  cursor: "pointer",
                  transition: "all 0.2s",
                  marginBottom: -1,
                  whiteSpace: "nowrap",
                }}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section id="automation-products" data-animate className="container" style={{ paddingTop: 40 }}>
        <div style={{
          opacity: isVisible("automation-products") ? 1 : 0,
          transform: isVisible("automation-products") ? "translateY(0)" : "translateY(40px)",
          transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
        }}>
          <p style={{ color: t.textTertiary, fontSize: 15, lineHeight: 1.7, marginBottom: 36, maxWidth: 640 }}>
            {currentCategory.description}
          </p>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 340px), 1fr))",
            gap: 20,
          }}>
            {currentProducts.map((product, i) => {
              const cardKey = `${activeCategory}-${i}`;
              return (
                <Link
                  to={`/automation/${product.slug}`}
                  key={cardKey}
                  onMouseEnter={() => setHoveredCard(cardKey)}
                  onMouseLeave={() => setHoveredCard(null)}
                  style={{
                    textDecoration: "none",
                    color: "inherit",
                    position: "relative",
                    borderRadius: 18,
                    border: `1px solid ${hoveredCard === cardKey ? t.accentBorder : t.borderPrimary}`,
                    background: t.bgCard,
                    overflow: "hidden",
                    display: "flex",
                    flexDirection: "column",
                    transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
                    transform: hoveredCard === cardKey ? "translateY(-6px)" : "translateY(0)",
                    boxShadow: hoveredCard === cardKey ? t.shadowCardHover : t.shadowCard,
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
                    opacity: hoveredCard === cardKey ? 1 : 0,
                    transition: "opacity 0.3s",
                  }} />

                  {/* Image area */}
                  <div style={{
                    height: 180,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "24px 20px 0",
                    position: "relative",
                  }}>
                    <div style={{
                      position: "absolute",
                      inset: 0,
                      background: `radial-gradient(circle at 50% 80%, rgba(193,32,51,${hoveredCard === cardKey ? "0.06" : "0.02"}), transparent 70%)`,
                      transition: "all 0.4s",
                    }} />
                    <img
                      src={product.images?.[0]}
                      alt={product.name}
                      style={{
                        maxHeight: 150,
                        maxWidth: "90%",
                        objectFit: "contain",
                        transition: "transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)",
                        transform: hoveredCard === cardKey ? "scale(1.08)" : "scale(1)",
                        filter: hoveredCard === cardKey ? "drop-shadow(0 8px 16px rgba(0,0,0,0.15))" : "none",
                      }}
                      onError={(e) => { e.currentTarget.style.display = "none"; }}
                    />
                  </div>

                  <div style={{ padding: "16px 24px 24px", flex: 1, display: "flex", flexDirection: "column" }}>
                    {/* Header with name and highlight badge */}
                    <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12, marginBottom: 12 }}>
                      <div>
                        <h3 style={{ fontSize: 19, fontWeight: 700, letterSpacing: -0.3, margin: 0 }}>
                          {product.name}
                        </h3>
                        {product.manufacturer && manufacturers[product.manufacturer] && (
                          <img
                            src={isDark ? manufacturers[product.manufacturer].logoDark : manufacturers[product.manufacturer].logoLight}
                            alt={product.manufacturer}
                            style={{ height: 14, width: "auto", opacity: 0.5, marginTop: 6, display: "block" }}
                          />
                        )}
                      </div>
                      <span style={{
                        fontSize: 10,
                        fontFamily: "'Space Mono', monospace",
                        color: "#C12033",
                        background: "rgba(193,32,51,0.08)",
                        padding: "4px 10px",
                        borderRadius: 20,
                        fontWeight: 600,
                        whiteSpace: "nowrap",
                        flexShrink: 0,
                      }}>
                        {product.highlight}
                      </span>
                    </div>

                    <p style={{
                      fontSize: 14,
                      color: t.textTertiary,
                      lineHeight: 1.7,
                      margin: "0 0 20px 0",
                      flex: 1,
                    }}>
                      {product.description}
                    </p>

                    {/* Features */}
                    <div style={{
                      borderTop: `1px solid ${t.borderPrimary}`,
                      paddingTop: 16,
                      display: "flex",
                      flexDirection: "column",
                      gap: 8,
                    }}>
                      {product.features.map((feature, fi) => (
                        <div key={fi} style={{
                          display: "flex",
                          alignItems: "flex-start",
                          gap: 8,
                          fontSize: 13,
                          color: t.textSecondary,
                          lineHeight: 1.4,
                        }}>
                          <span style={{ color: "#C12033", fontSize: 8, marginTop: 4, flexShrink: 0 }}>●</span>
                          {feature}
                        </div>
                      ))}
                    </div>

                    {/* View details link */}
                    <div style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 6,
                      marginTop: 16,
                      fontSize: 13,
                      fontWeight: 600,
                      color: hoveredCard === cardKey ? "#C12033" : t.textTertiary,
                      transition: "color 0.3s",
                    }}>
                      View details
                      <span style={{
                        transition: "transform 0.3s",
                        transform: hoveredCard === cardKey ? "translateX(4px)" : "translateX(0)",
                        fontSize: 16,
                      }}>→</span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <CTABand
        eyebrow="Automate Your Shop"
        title={<>Ready to Automate Your <span style={{ color: "#E8475A" }}>Production?</span></>}
        description="Our automation specialists will assess your current workflow and design a solution tailored to your production goals."
        primary={{ label: "Contact Our Team", to: "/contact?interest=automation" }}
        secondary={{ label: "View Machines", to: "/machines" }}
      />
    </>
  );
};

export default AutomationPage;
