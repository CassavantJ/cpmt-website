import { Link } from "react-router-dom";
import { LuArrowRight, LuTarget, LuUsers, LuAward, LuLightbulb, LuCircleCheck, LuMapPin } from "react-icons/lu";
import { useTheme } from "../contexts/ThemeContext";
import useDocumentTitle from "../hooks/useDocumentTitle";
import PageHero from "../components/PageHero";
import SectionHeader from "../components/SectionHeader";
import CTABand from "../components/CTABand";

const AboutPage = ({ isVisible }) => {
  useDocumentTitle("About Us");
  const { t } = useTheme();

  const values = [
    {
      icon: LuTarget,
      title: "Precision First",
      description: "Every machine we sell, every solution we engineer, and every service call we make is driven by an unwavering commitment to precision and quality.",
    },
    {
      icon: LuUsers,
      title: "Customer Partnership",
      description: "We don't just sell machines — we build lasting partnerships. Your success on the shop floor is our success, and we're with you every step of the way.",
    },
    {
      icon: LuAward,
      title: "Technical Excellence",
      description: "Our factory-trained engineers and technicians bring deep expertise to every project, from initial consultation through installation and ongoing support.",
    },
    {
      icon: LuLightbulb,
      title: "Continuous Innovation",
      description: "Manufacturing never stands still, and neither do we. We stay ahead of industry trends to bring you the latest in CNC technology and automation.",
    },
  ];

  const milestones = [
    { year: "Founded", detail: "Cassavant Precision Machine Tools established as an authorized Mazak distributor, committed to delivering world-class CNC solutions." },
    { year: "Growth", detail: "Expanded our service capabilities with factory-trained technicians and a dedicated parts department for rapid response." },
    { year: "Innovation", detail: "Introduced turnkey manufacturing solutions and automation integration, helping customers modernize their production." },
    { year: "Today", detail: "A full-service partner for CNC machine sales, engineering, automation, and support — serving manufacturers across the region." },
  ];

  const strengths = [
    { label: "Woman-Owned Business", desc: "Proudly woman-owned and operated, bringing diverse leadership and a partnership-first approach to the CNC industry." },
    { label: "Authorized Mazak Distributor", desc: "Factory-backed sales, service, and parts for the full Mazak product line." },
    { label: "Factory-Trained Technicians", desc: "Our service team is certified by Mazak to handle everything from routine PM to complex repairs." },
    { label: "Application Engineering", desc: "Dedicated engineers who analyze your parts and processes to recommend the optimal machine and tooling." },
    { label: "Turnkey Solutions", desc: "From machine selection to installation, tooling, fixturing, programming, and operator training." },
    { label: "Automation Integration", desc: "Robot loading, bar feeders, pallet changers, and custom automation to maximize your throughput." },
    { label: "24/7 Service Support", desc: "Emergency breakdown response and remote diagnostics to minimize your downtime." },
    { label: "GSA Contract Holder", desc: "Approved GSA contractor, making it easy for federal and government agencies to purchase Mazak CNC equipment and services." },
  ];

  const missionStats = [
    { value: "100%", label: "Mazak Authorized" },
    { value: "WBE", label: "Woman-Owned Business" },
    { value: "24/7", label: "Service Support" },
    { value: "Expert", label: "Application Engineering" },
  ];

  const territories = [
    { region: "Arizona", detail: "Statewide" },
    { region: "New Mexico", detail: "Statewide" },
    { region: "Southern California", detail: "Regional" },
    { region: "Clark County, NV", detail: "Las Vegas metro area" },
    { region: "El Paso, TX", detail: "El Paso County" },
  ];

  const reveal = (id, delay = 0) => ({
    opacity: isVisible(id) ? 1 : 0,
    transform: isVisible(id) ? "translateY(0)" : "translateY(32px)",
    transition: `all 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s`,
  });

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "About Us" }]}
        eyebrow="About Us"
        title={<>Your Partner in <span className="red-accent">Precision Manufacturing</span></>}
        description="Cassavant Precision Machine Tools is a woman-owned, authorized Mazak distributor — delivering world-class CNC machines, engineering expertise, and dedicated service to manufacturers who demand the best."
        actions={
          <>
            <Link to="/contact" className="cta-primary">Get in Touch <LuArrowRight size={18} /></Link>
            <Link to="/machines" className="cta-outline">Explore Machines</Link>
          </>
        }
      />

      {/* ==================== MISSION ==================== */}
      <section id="mission" data-animate style={{ padding: "clamp(64px, 8vw, 112px) 0" }}>
        <div className="container" style={{
          display: "flex",
          gap: "clamp(40px, 6vw, 88px)",
          alignItems: "center",
          flexWrap: "wrap",
          ...reveal("mission"),
        }}>
          <div style={{ flex: "1 1 440px" }}>
            <div className="section-label">Our Mission</div>
            <h2 className="section-title" style={{ marginBottom: 24 }}>
              Empowering Manufacturers to <span className="red-accent">Build Better</span>
            </h2>
            <p style={{ fontSize: 17, color: t.textSecondary, lineHeight: 1.8, marginBottom: 20 }}>
              At Cassavant Precision Machine Tools, we believe that exceptional manufacturing starts with the right partner. We go beyond selling machines — we deliver complete solutions that help your shop run faster, cut more accurately, and grow more profitably.
            </p>
            <p style={{ fontSize: 17, color: t.textSecondary, lineHeight: 1.8 }}>
              As a woman-owned business and authorized Mazak distributor, we bring the full power of Mazak's world-leading CNC technology to your shop floor, backed by our own team of factory-trained engineers and technicians who understand the demands of modern manufacturing.
            </p>
          </div>

          <div style={{
            flex: "1 1 340px",
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: 16,
          }}>
            {missionStats.map((stat, i) => (
              <div key={stat.label} style={{
                padding: "28px 20px",
                borderRadius: 18,
                border: `1px solid ${i === 0 ? "#C12033" : t.borderPrimary}`,
                background: i === 0 ? "#C12033" : t.bgSection,
                color: i === 0 ? "#FFFFFF" : "inherit",
                textAlign: "center",
              }}>
                <div style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: "clamp(22px, 2.4vw, 30px)",
                  fontWeight: 700,
                  color: i === 0 ? "#FFFFFF" : "#C12033",
                  marginBottom: 6,
                }}>
                  {stat.value}
                </div>
                <div style={{
                  fontSize: 11,
                  color: i === 0 ? "rgba(255,255,255,0.8)" : t.textTertiary,
                  fontFamily: "'Space Mono', monospace",
                  letterSpacing: 1,
                  textTransform: "uppercase",
                  lineHeight: 1.4,
                }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== VALUES ==================== */}
      <section id="values" data-animate style={{
        padding: "clamp(64px, 8vw, 112px) 0",
        background: t.bgSection,
        borderTop: `1px solid ${t.borderDivider}`,
        borderBottom: `1px solid ${t.borderDivider}`,
      }}>
        <div className="container" style={reveal("values")}>
          <SectionHeader align="center" eyebrow="What Drives Us" title={<>Our <span className="red-accent">Values</span></>} />
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))",
            gap: 20,
          }}>
            {values.map((val, i) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  className="service-card"
                  style={{ padding: "clamp(26px, 3vw, 36px)", cursor: "default", ...reveal("values", i * 0.08) }}
                >
                  <div className="icon-badge" style={{ marginBottom: 22 }}><Icon size={22} /></div>
                  <h3 style={{ fontSize: 20, fontWeight: 700, letterSpacing: -0.3, marginBottom: 10 }}>
                    {val.title}
                  </h3>
                  <p style={{ color: t.textSecondary, fontSize: 15, lineHeight: 1.7 }}>
                    {val.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================== STORY / MILESTONES ==================== */}
      <section id="story" data-animate style={{ padding: "clamp(64px, 8vw, 112px) 0" }}>
        <div className="container" style={reveal("story")}>
          <SectionHeader align="center" eyebrow="Our Journey" title={<>Built on <span className="red-accent">Experience</span></>} />
          <div style={{ position: "relative", maxWidth: 880, margin: "0 auto" }}>
            {/* Vertical timeline line */}
            <div style={{
              position: "absolute",
              left: 27,
              top: 28,
              bottom: 28,
              width: 2,
              background: `linear-gradient(to bottom, #C12033, ${t.borderPrimary})`,
            }} />

            {milestones.map((m, i) => (
              <div
                key={m.year}
                style={{
                  display: "flex",
                  gap: "clamp(16px, 3vw, 32px)",
                  alignItems: "flex-start",
                  marginBottom: i < milestones.length - 1 ? 28 : 0,
                  ...reveal("story", i * 0.12),
                }}
              >
                <div style={{
                  width: 56,
                  height: 56,
                  borderRadius: "50%",
                  background: i === milestones.length - 1 ? "#C12033" : t.bgCard,
                  border: "2px solid #C12033",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 16,
                  fontWeight: 700,
                  color: i === milestones.length - 1 ? "#FFFFFF" : "#C12033",
                  fontFamily: "'Space Mono', monospace",
                  flexShrink: 0,
                  boxShadow: `0 0 0 6px ${t.bgMain}`,
                  position: "relative",
                  zIndex: 1,
                }}>
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div className="service-card" style={{ flex: 1, padding: "clamp(20px, 3vw, 28px)", cursor: "default" }}>
                  <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, letterSpacing: -0.3 }}>
                    {m.year}
                  </h3>
                  <p style={{ fontSize: 15, color: t.textTertiary, lineHeight: 1.7 }}>
                    {m.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== WHY CHOOSE US ==================== */}
      <section id="strengths" data-animate style={{
        padding: "clamp(64px, 8vw, 112px) 0",
        background: t.bgSection,
        borderTop: `1px solid ${t.borderDivider}`,
        borderBottom: `1px solid ${t.borderDivider}`,
      }}>
        <div className="container" style={reveal("strengths")}>
          <SectionHeader eyebrow="Why CPMT" title={<>Why Choose <span className="red-accent">Us</span></>} />
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 360px), 1fr))",
            gap: 16,
          }}>
            {strengths.map((item, i) => (
              <div
                key={item.label}
                className="service-card"
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 14,
                  padding: "22px 24px",
                  cursor: "default",
                  ...reveal("strengths", i * 0.05),
                }}
              >
                <LuCircleCheck size={22} style={{ color: "#C12033", flexShrink: 0, marginTop: 1 }} />
                <div>
                  <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 4 }}>{item.label}</div>
                  <div style={{ fontSize: 14, color: t.textTertiary, lineHeight: 1.6 }}>{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== TERRITORY ==================== */}
      <section id="territory" data-animate style={{ padding: "clamp(64px, 8vw, 112px) 0 0" }}>
        <div className="container" style={reveal("territory")}>
          <SectionHeader
            align="center"
            eyebrow="Our Territory"
            title={<>Where We <span className="red-accent">Serve</span></>}
            description="We provide Mazak CNC machine sales, service, and support across the following territories."
          />
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 200px), 1fr))",
            gap: 16,
            maxWidth: 1200,
            margin: "0 auto",
          }}>
            {territories.map((territory, i) => (
              <div
                key={territory.region}
                className="service-card"
                style={{ padding: "26px 22px", textAlign: "center", cursor: "default", ...reveal("territory", i * 0.08) }}
              >
                <LuMapPin size={22} style={{ color: "#C12033", marginBottom: 12 }} />
                <div style={{ fontSize: 19, fontWeight: 700, letterSpacing: -0.3, marginBottom: 6 }}>
                  {territory.region}
                </div>
                <div style={{
                  fontSize: 12,
                  color: t.textTertiary,
                  fontFamily: "'Space Mono', monospace",
                  letterSpacing: 1,
                  textTransform: "uppercase",
                }}>
                  {territory.detail}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABand
        eyebrow="Let's Work Together"
        title={<>Ready to elevate your <span style={{ color: "#E8475A" }}>manufacturing?</span></>}
        description="Whether you're looking for a new machine, need service on your existing equipment, or want to explore automation — our team is here to help."
        primary={{ label: "Contact Us", to: "/contact" }}
        secondary={{ label: "View Machines", to: "/machines" }}
      />
    </>
  );
};

export default AboutPage;
