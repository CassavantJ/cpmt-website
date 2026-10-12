// Eyebrow + heading + optional description, centered or left-aligned.
// When left-aligned, `action` (e.g. a "View all" link) sits on the right.
const SectionHeader = ({ eyebrow, title, description, align = "left", action, style }) => {
  const centered = align === "center";

  return (
    <div style={{
      display: "flex",
      flexWrap: "wrap",
      alignItems: "flex-end",
      justifyContent: centered ? "center" : "space-between",
      gap: 24,
      marginBottom: "clamp(32px, 4vw, 56px)",
      textAlign: centered ? "center" : "left",
      ...style,
    }}>
      <div style={{ maxWidth: centered ? 720 : 760 }}>
        {eyebrow && <div className="section-label">{eyebrow}</div>}
        <h2 className="section-title">{title}</h2>
        {description && (
          <p className="section-desc" style={centered ? { marginLeft: "auto", marginRight: "auto" } : undefined}>
            {description}
          </p>
        )}
      </div>
      {action && !centered && <div style={{ flexShrink: 0 }}>{action}</div>}
    </div>
  );
};

export default SectionHeader;
