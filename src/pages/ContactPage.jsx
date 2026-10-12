import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { LuPhone, LuMail, LuMapPin, LuArrowRight, LuCircleCheck, LuHeadset } from "react-icons/lu";
import { useTheme } from "../contexts/ThemeContext";
import useDocumentTitle from "../hooks/useDocumentTitle";
import siteConfig from "../siteConfig";
import PageHero from "../components/PageHero";

const interestOptions = [
  { value: "general", label: "General Inquiry" },
  { value: "service", label: "Service & Repair" },
  { value: "parts", label: "Parts" },
  { value: "maintenance", label: "Preventive Maintenance" },
  { value: "technical-support", label: "Technical Support" },
  { value: "training", label: "Engineering & Training" },
];

const emptyForm = { name: "", email: "", phone: "", message: "", interest: "general" };
const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

const ContactPage = ({ isVisible }) => {
  useDocumentTitle("Contact");
  const { t } = useTheme();
  const [searchParams] = useSearchParams();
  const requestedInterest = searchParams.get("interest");
  const initialInterest = interestOptions.some((o) => o.value === requestedInterest) ? requestedInterest : "general";

  const [contactForm, setContactForm] = useState({ ...emptyForm, interest: initialInterest });
  const [errors, setErrors] = useState({});
  const [submitState, setSubmitState] = useState("idle"); // idle | sending | sent | error

  const update = (field) => (e) => {
    setContactForm({ ...contactForm, [field]: e.target.value });
    if (errors[field]) setErrors({ ...errors, [field]: undefined });
  };

  const validate = () => {
    const next = {};
    if (!contactForm.name.trim()) next.name = "Please enter your name.";
    if (!contactForm.email.trim()) next.email = "Please enter your email.";
    else if (!isValidEmail(contactForm.email.trim())) next.email = "Please enter a valid email address.";
    if (!contactForm.message.trim()) next.message = "Please tell us how we can help.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitState("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(contactForm),
      });
      if (!res.ok) throw new Error("Failed to send");
      setSubmitState("sent");
      setContactForm({ ...emptyForm });
    } catch {
      setSubmitState("error");
    }
  };

  const contactItems = [
    { icon: LuPhone, label: "Call Us", value: siteConfig.phone.label, href: siteConfig.phone.href },
    { icon: LuMail, label: "Email", value: siteConfig.email, href: `mailto:${siteConfig.email}` },
    { icon: LuMapPin, label: "Visit", value: siteConfig.location },
  ];

  const fieldError = (field) =>
    errors[field] && <p id={`${field}-error`} className="field-error">{errors[field]}</p>;
  const fieldProps = (field) => ({
    id: field,
    name: field,
    className: "input-field",
    value: contactForm[field],
    onChange: update(field),
    "aria-invalid": errors[field] ? "true" : undefined,
    "aria-describedby": errors[field] ? `${field}-error` : undefined,
  });

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Contact" }]}
        eyebrow="Get In Touch"
        title={<>Let's Get You <span className="red-accent">Back Running</span></>}
        description="Whether it's an emergency repair, a parts order, or a preventive maintenance plan, our service team is ready to help."
      />

      <section id="contact" data-animate style={{ padding: "clamp(56px, 7vw, 96px) 0 clamp(80px, 10vw, 128px)" }}>
        <div className="container contact-layout" style={{
          opacity: isVisible("contact") ? 1 : 0,
          transform: isVisible("contact") ? "translateY(0)" : "translateY(40px)",
          transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
        }}>
          {/* Contact details */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {contactItems.map(({ icon: Icon, label, value, href }) => {
              const inner = (
                <>
                  <div className="icon-badge"><Icon size={22} /></div>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: 12, color: t.textTertiary, fontFamily: "'Space Mono', monospace", fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase" }}>{label}</div>
                    <div style={{ fontSize: 18, fontWeight: 700, marginTop: 2, overflowWrap: "anywhere" }}>{value}</div>
                  </div>
                </>
              );
              const style = { display: "flex", alignItems: "center", gap: 16, padding: "18px 20px", textDecoration: "none", color: "inherit", cursor: href ? "pointer" : "default" };
              return href ? (
                <a key={label} href={href} className="service-card" style={style}>{inner}</a>
              ) : (
                <div key={label} className="service-card" style={style}>{inner}</div>
              );
            })}

            <div style={{
              marginTop: 8,
              padding: "24px",
              borderRadius: 16,
              background: t.panelBg,
              border: `1px solid ${t.panelBorder}`,
              color: "#FAFAFA",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                <LuHeadset size={20} style={{ color: "#E8475A" }} />
                <div style={{ fontWeight: 700, fontSize: 16 }}>Machine down?</div>
              </div>
              <p style={{ fontSize: 14, color: "rgba(250,250,250,0.7)", lineHeight: 1.6, marginBottom: 16 }}>
                Skip the form — call our 24/7 service hotline for emergency support.
              </p>
              <a href={siteConfig.serviceHotline.href} className="cta-primary btn-sm">
                <LuPhone size={16} /> {siteConfig.serviceHotline.label}
              </a>
            </div>
          </div>

          {/* Form */}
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
                <h2 style={{ fontSize: 28, fontWeight: 800, letterSpacing: "-0.02em", marginBottom: 10 }}>Message sent</h2>
                <p style={{ color: t.textSecondary, fontSize: 16, lineHeight: 1.7, maxWidth: 380, margin: "0 auto 28px" }}>
                  Thanks for reaching out. A member of our team will get back to you soon.
                </p>
                <button type="button" className="cta-outline" onClick={() => setSubmitState("idle")}>
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <h2 style={{ fontSize: 24, fontWeight: 800, letterSpacing: "-0.02em", marginBottom: 6 }}>Send us a message</h2>
                <p style={{ color: t.textTertiary, fontSize: 14, marginBottom: 28 }}>
                  Fields marked <span style={{ color: "#C12033" }}>*</span> are required.
                </p>

                <div className="form-row" style={{ marginBottom: 18 }}>
                  <div>
                    <label htmlFor="name" className="field-label">Name<span className="req">*</span></label>
                    <input {...fieldProps("name")} autoComplete="name" placeholder="John Smith" required />
                    {fieldError("name")}
                  </div>
                  <div>
                    <label htmlFor="email" className="field-label">Email<span className="req">*</span></label>
                    <input {...fieldProps("email")} type="email" autoComplete="email" placeholder="john@company.com" required />
                    {fieldError("email")}
                  </div>
                </div>
                <div className="form-row" style={{ marginBottom: 18 }}>
                  <div>
                    <label htmlFor="phone" className="field-label">Phone</label>
                    <input {...fieldProps("phone")} type="tel" autoComplete="tel" placeholder="(555) 555-0000" />
                  </div>
                  <div>
                    <label htmlFor="interest" className="field-label">I'm interested in</label>
                    <select {...fieldProps("interest")} style={{ cursor: "pointer" }}>
                      {interestOptions.map((o) => (
                        <option key={o.value} value={o.value}>{o.label}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div style={{ marginBottom: 26 }}>
                  <label htmlFor="message" className="field-label">Message<span className="req">*</span></label>
                  <textarea
                    {...fieldProps("message")}
                    placeholder="Tell us about your machine (model, serial number) and what you need..."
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
                  {submitState === "sending" ? "Sending..." : <>Submit Inquiry <LuArrowRight size={18} /></>}
                </button>
                {submitState === "error" && (
                  <p role="alert" style={{ color: "#C12033", fontSize: 14, marginTop: 14, textAlign: "center", lineHeight: 1.6 }}>
                    Something went wrong sending your message. Please try again or email us at{" "}
                    <a href={`mailto:${siteConfig.email}`} style={{ color: "#C12033", fontWeight: 600 }}>{siteConfig.email}</a>.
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

export default ContactPage;
