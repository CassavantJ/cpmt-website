import { useState } from "react";
import {
  LuArrowRight, LuWrench, LuUsers, LuAward, LuMapPin, LuClock, LuChevronDown,
  LuCircleCheck, LuUpload, LuFileText, LuX, LuSend, LuSearch, LuMessageSquare,
} from "react-icons/lu";
import { useTheme } from "../contexts/ThemeContext";
import useDocumentTitle from "../hooks/useDocumentTitle";
import siteConfig from "../siteConfig";
import PageHero from "../components/PageHero";
import SectionHeader from "../components/SectionHeader";
import careerData from "../careers.json";

const GENERAL_APPLICATION = "General Application";
const MAX_RESUME_MB = 3;
const RESUME_EXTENSIONS = ["pdf", "doc", "docx"];

const emptyForm = { name: "", email: "", phone: "", position: GENERAL_APPLICATION, message: "" };
const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

const readAsBase64 = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(",")[1]);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });

const perks = [
  { icon: LuWrench, title: "Hands-On Work", desc: "Work on industry-leading Mazak CNC machines in shops across a wide range of industries." },
  { icon: LuUsers, title: "People-First Culture", desc: "We're a woman-owned business built on partnership — with our customers and with each other." },
  { icon: LuAward, title: "Grow Your Skills", desc: "Build deep expertise working alongside experienced, factory-trained technicians." },
  { icon: LuMapPin, title: "Arizona & Southern California", desc: "Support manufacturers throughout Arizona and Southern California." },
];

const steps = [
  { icon: LuSend, title: "Apply", desc: "Send us your details and resume using the form." },
  { icon: LuSearch, title: "Review", desc: "Our team reviews your experience against our open roles." },
  { icon: LuMessageSquare, title: "Conversation", desc: "If there's a fit, we'll reach out to set up a conversation." },
];

const CareersPage = ({ isVisible }) => {
  useDocumentTitle("Careers");
  const { t } = useTheme();
  const positions = careerData.positions;

  const [openSlug, setOpenSlug] = useState(positions[0]?.slug ?? null);
  const [form, setForm] = useState(emptyForm);
  const [resume, setResume] = useState(null);
  const [errors, setErrors] = useState({});
  const [submitState, setSubmitState] = useState("idle"); // idle | sending | sent | error

  const update = (field) => (e) => {
    setForm({ ...form, [field]: e.target.value });
    if (errors[field]) setErrors({ ...errors, [field]: undefined });
  };

  const applyFor = (title) => {
    setForm((f) => ({ ...f, position: title }));
    setSubmitState("idle");
    document.getElementById("apply")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleResume = (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    const ext = file.name.split(".").pop().toLowerCase();
    if (!RESUME_EXTENSIONS.includes(ext)) {
      setErrors({ ...errors, resume: "Please upload a PDF or Word document." });
      return;
    }
    if (file.size > MAX_RESUME_MB * 1024 * 1024) {
      setErrors({ ...errors, resume: `Please upload a file smaller than ${MAX_RESUME_MB} MB.` });
      return;
    }
    setResume(file);
    setErrors({ ...errors, resume: undefined });
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!form.email.trim()) next.email = "Please enter your email.";
    else if (!isValidEmail(form.email.trim())) next.email = "Please enter a valid email address.";
    if (!form.message.trim()) next.message = "Please tell us a little about your experience.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitState("sending");
    try {
      const payload = { ...form };
      if (resume) {
        payload.resume = { filename: resume.name, data: await readAsBase64(resume) };
      }
      const res = await fetch("/api/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Failed to send");
      setSubmitState("sent");
      setForm(emptyForm);
      setResume(null);
    } catch {
      setSubmitState("error");
    }
  };

  const fieldError = (field) =>
    errors[field] && <p id={`${field}-error`} className="field-error">{errors[field]}</p>;
  const fieldProps = (field) => ({
    id: field,
    name: field,
    className: "input-field",
    value: form[field],
    onChange: update(field),
    "aria-invalid": errors[field] ? "true" : undefined,
    "aria-describedby": errors[field] ? `${field}-error` : undefined,
  });

  const reveal = (id, delay = 0) => ({
    opacity: isVisible(id) ? 1 : 0,
    transform: isVisible(id) ? "translateY(0)" : "translateY(32px)",
    transition: `all 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s`,
  });

  const chipStyle = {
    display: "inline-flex",
    alignItems: "center",
    gap: 6,
    fontSize: 13,
    color: t.textSecondary,
    background: t.bgSection,
    border: `1px solid ${t.borderPrimary}`,
    borderRadius: 100,
    padding: "5px 12px",
  };

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Careers" }]}
        eyebrow="Careers"
        title={<>Build Your Career <span className="red-accent">With Us</span></>}
        description="We're always looking for skilled, dependable people who take pride in keeping manufacturers running. Explore our open positions or send us a general application."
        actions={
          <>
            <a href="#positions" className="cta-primary">View Open Positions <LuArrowRight size={18} /></a>
            <a href="#apply" className="cta-outline">Apply Now</a>
          </>
        }
      />

      {/* ==================== WHY CPMT ==================== */}
      <section id="why" data-animate style={{ padding: "clamp(64px, 8vw, 104px) 0" }}>
        <div className="container" style={reveal("why")}>
          <SectionHeader align="center" eyebrow="Why CPMT" title={<>A Place to Do Your <span className="red-accent">Best Work</span></>} />
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 250px), 1fr))",
            gap: 20,
          }}>
            {perks.map(({ icon: Icon, title, desc }, i) => (
              <div key={title} className="service-card" style={{ padding: "clamp(24px, 3vw, 32px)", cursor: "default", ...reveal("why", i * 0.08) }}>
                <div className="icon-badge" style={{ marginBottom: 20 }}><Icon size={22} /></div>
                <h3 style={{ fontSize: 19, fontWeight: 700, letterSpacing: -0.3, marginBottom: 8 }}>{title}</h3>
                <p style={{ color: t.textSecondary, fontSize: 15, lineHeight: 1.7 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== OPEN POSITIONS ==================== */}
      <section id="positions" data-animate style={{
        padding: "clamp(64px, 8vw, 104px) 0",
        background: t.bgSection,
        borderTop: `1px solid ${t.borderDivider}`,
        borderBottom: `1px solid ${t.borderDivider}`,
        scrollMarginTop: 76,
      }}>
        <div className="container" style={{ maxWidth: 1100, ...reveal("positions") }}>
          <SectionHeader
            eyebrow="Open Positions"
            title={<>Join Our <span className="red-accent">Team</span></>}
            description={positions.length
              ? `${positions.length} open ${positions.length === 1 ? "position" : "positions"} — don't see the right fit? Send a general application.`
              : undefined}
          />

          {positions.length === 0 ? (
            <div className="service-card" style={{ padding: "40px 28px", textAlign: "center", cursor: "default" }}>
              <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>No open positions right now</h3>
              <p style={{ color: t.textSecondary, fontSize: 15, lineHeight: 1.7, maxWidth: 520, margin: "0 auto 24px" }}>
                We're always glad to hear from skilled people. Send us a general application and we'll keep you in mind for future openings.
              </p>
              <button type="button" className="cta-primary btn-sm" onClick={() => applyFor(GENERAL_APPLICATION)}>
                Send a General Application <LuArrowRight size={16} />
              </button>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {positions.map((job) => {
                const isOpen = openSlug === job.slug;
                return (
                  <article
                    key={job.slug}
                    style={{
                      borderRadius: 18,
                      border: `1px solid ${isOpen ? t.accentBorder : t.borderPrimary}`,
                      background: t.bgCard,
                      boxShadow: isOpen ? t.shadowCardHover : t.shadowCard,
                      transition: "all 0.3s",
                      overflow: "hidden",
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenSlug(isOpen ? null : job.slug)}
                      aria-expanded={isOpen}
                      aria-controls={`job-${job.slug}`}
                      style={{
                        width: "100%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 16,
                        padding: "clamp(20px, 3vw, 28px)",
                        background: "none",
                        border: "none",
                        color: "inherit",
                        textAlign: "left",
                        cursor: "pointer",
                        font: "inherit",
                      }}
                    >
                      <div style={{ minWidth: 0 }}>
                        <h3 style={{ fontSize: "clamp(19px, 2.2vw, 23px)", fontWeight: 700, letterSpacing: -0.4, marginBottom: 10 }}>
                          {job.title}
                        </h3>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                          <span style={chipStyle}><LuClock size={14} style={{ color: "#C12033" }} /> {job.type}</span>
                          <span style={chipStyle}><LuMapPin size={14} style={{ color: "#C12033" }} /> {job.location}</span>
                        </div>
                      </div>
                      <span className="icon-btn" aria-hidden="true" style={{ flexShrink: 0, pointerEvents: "none" }}>
                        <LuChevronDown size={18} style={{ transform: isOpen ? "rotate(180deg)" : "none", transition: "transform 0.25s" }} />
                      </span>
                    </button>

                    {isOpen && (
                      <div id={`job-${job.slug}`} style={{ padding: "0 clamp(20px, 3vw, 28px) clamp(20px, 3vw, 28px)", animation: "fadeIn 0.3s ease-out" }}>
                        <p style={{ color: t.textSecondary, fontSize: 16, lineHeight: 1.7, marginBottom: 24, maxWidth: 760 }}>
                          {job.summary}
                        </p>
                        <div style={{
                          display: "grid",
                          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
                          gap: 28,
                          marginBottom: 28,
                        }}>
                          {[["What You'll Do", job.responsibilities], ["What You'll Bring", job.qualifications]].map(([heading, items]) => (
                            <div key={heading}>
                              <h4 style={{
                                fontFamily: "'Space Mono', monospace",
                                fontSize: 12,
                                fontWeight: 700,
                                letterSpacing: 2,
                                textTransform: "uppercase",
                                color: "#C12033",
                                marginBottom: 14,
                              }}>
                                {heading}
                              </h4>
                              <ul className="check-list">
                                {items.map((item) => (
                                  <li key={item}><LuCircleCheck size={18} />{item}</li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                        <button type="button" className="cta-primary btn-sm" onClick={() => applyFor(job.title)}>
                          Apply for this Position <LuArrowRight size={16} />
                        </button>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* ==================== APPLICATION FORM ==================== */}
      <section id="apply" data-animate style={{ padding: "clamp(64px, 8vw, 112px) 0", scrollMarginTop: 76 }}>
        <div className="container contact-layout" style={reveal("apply")}>
          <div>
            <div className="section-label">Apply</div>
            <h2 className="section-title" style={{ marginBottom: 16 }}>
              Send Us Your <span className="red-accent">Application</span>
            </h2>
            <p style={{ color: t.textSecondary, fontSize: 16, lineHeight: 1.7, marginBottom: 32 }}>
              Apply for an open position or send a general application. Attaching your resume helps us review your experience faster.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              {steps.map(({ icon: Icon, title, desc }, i) => (
                <div key={title} style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
                  <div className="icon-badge"><Icon size={20} /></div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 2 }}>
                      <span style={{ fontFamily: "'Space Mono', monospace", color: "#C12033", marginRight: 8 }}>{String(i + 1).padStart(2, "0")}</span>
                      {title}
                    </div>
                    <div style={{ color: t.textTertiary, fontSize: 14, lineHeight: 1.6 }}>{desc}</div>
                  </div>
                </div>
              ))}
            </div>
            <p style={{ color: t.textTertiary, fontSize: 14, lineHeight: 1.6, marginTop: 32 }}>
              Prefer email? Send your resume to{" "}
              <a href={`mailto:${siteConfig.careersEmail}`} style={{ color: "#C12033", fontWeight: 600 }}>{siteConfig.careersEmail}</a>.
            </p>
          </div>

          <div style={{
            background: t.bgCard,
            border: `1px solid ${t.borderPrimary}`,
            borderRadius: 20,
            padding: "clamp(24px, 4vw, 44px)",
            boxShadow: t.shadowCardHover,
          }}>
            {submitState === "sent" ? (
              <div role="status" style={{ textAlign: "center", padding: "40px 0" }}>
                <LuCircleCheck size={56} style={{ color: "#C12033", marginBottom: 20 }} />
                <h2 style={{ fontSize: 28, fontWeight: 800, letterSpacing: "-0.02em", marginBottom: 10 }}>Application sent</h2>
                <p style={{ color: t.textSecondary, fontSize: 16, lineHeight: 1.7, maxWidth: 380, margin: "0 auto 28px" }}>
                  Thanks for your interest in joining CPMT. We'll review your application and reach out if there's a fit.
                </p>
                <button type="button" className="cta-outline" onClick={() => setSubmitState("idle")}>
                  Submit another application
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <h3 style={{ fontSize: 24, fontWeight: 800, letterSpacing: "-0.02em", marginBottom: 6 }}>Job application</h3>
                <p style={{ color: t.textTertiary, fontSize: 14, marginBottom: 28 }}>
                  Fields marked <span style={{ color: "#C12033" }}>*</span> are required.
                </p>

                <div className="form-row" style={{ marginBottom: 18 }}>
                  <div>
                    <label htmlFor="name" className="field-label">Full name<span className="req">*</span></label>
                    <input {...fieldProps("name")} autoComplete="name" placeholder="John Smith" required />
                    {fieldError("name")}
                  </div>
                  <div>
                    <label htmlFor="email" className="field-label">Email<span className="req">*</span></label>
                    <input {...fieldProps("email")} type="email" autoComplete="email" placeholder="john@email.com" required />
                    {fieldError("email")}
                  </div>
                </div>
                <div className="form-row" style={{ marginBottom: 18 }}>
                  <div>
                    <label htmlFor="phone" className="field-label">Phone</label>
                    <input {...fieldProps("phone")} type="tel" autoComplete="tel" placeholder="(555) 555-0000" />
                  </div>
                  <div>
                    <label htmlFor="position" className="field-label">Position</label>
                    <select {...fieldProps("position")} style={{ cursor: "pointer" }}>
                      {positions.map((job) => (
                        <option key={job.slug} value={job.title}>{job.title}</option>
                      ))}
                      <option value={GENERAL_APPLICATION}>{GENERAL_APPLICATION}</option>
                    </select>
                  </div>
                </div>

                <div style={{ marginBottom: 18 }}>
                  <span className="field-label" id="resume-label">Resume</span>
                  {resume ? (
                    <div className="file-drop" style={{ cursor: "default", borderStyle: "solid" }}>
                      <div className="icon-badge"><LuFileText size={20} /></div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontWeight: 600, fontSize: 15, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{resume.name}</div>
                        <div style={{ color: t.textTertiary, fontSize: 13 }}>
                          {resume.size < 1024 * 1024 ? `${Math.max(1, Math.round(resume.size / 1024))} KB` : `${(resume.size / 1024 / 1024).toFixed(1)} MB`}
                        </div>
                      </div>
                      <button type="button" className="icon-btn" onClick={() => setResume(null)} aria-label="Remove resume">
                        <LuX size={18} />
                      </button>
                    </div>
                  ) : (
                    <label className="file-drop" data-invalid={errors.resume ? "true" : undefined}>
                      <input
                        type="file"
                        className="sr-only"
                        accept=".pdf,.doc,.docx"
                        onChange={handleResume}
                        aria-labelledby="resume-label"
                        aria-describedby={errors.resume ? "resume-error" : "resume-hint"}
                      />
                      <div className="icon-badge"><LuUpload size={20} /></div>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: 15 }}>Upload your resume</div>
                        <div id="resume-hint" style={{ color: t.textTertiary, fontSize: 13 }}>PDF or Word, up to {MAX_RESUME_MB} MB (optional)</div>
                      </div>
                    </label>
                  )}
                  {fieldError("resume")}
                </div>

                <div style={{ marginBottom: 26 }}>
                  <label htmlFor="message" className="field-label">About you<span className="req">*</span></label>
                  <textarea
                    {...fieldProps("message")}
                    placeholder="Tell us about your experience, the machines you've worked on, and what you're looking for..."
                    rows={5}
                    style={{ resize: "vertical", fontFamily: "'Outfit', sans-serif" }}
                    required
                  />
                  {fieldError("message")}
                </div>

                <button
                  type="submit"
                  className="cta-primary"
                  style={{ width: "100%", opacity: submitState === "sending" ? 0.7 : 1 }}
                  disabled={submitState === "sending"}
                >
                  {submitState === "sending" ? "Sending..." : <>Submit Application <LuArrowRight size={18} /></>}
                </button>
                {submitState === "error" && (
                  <p role="alert" style={{ color: "#C12033", fontSize: 14, marginTop: 14, textAlign: "center", lineHeight: 1.6 }}>
                    Something went wrong sending your application. Please try again or email us at{" "}
                    <a href={`mailto:${siteConfig.careersEmail}`} style={{ color: "#C12033", fontWeight: 600 }}>{siteConfig.careersEmail}</a>.
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
};

export default CareersPage;
