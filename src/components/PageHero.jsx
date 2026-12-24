import Breadcrumbs from "./Breadcrumbs";
import MachineVideo from "./MachineVideo";

// Standard header band for interior pages.
// `title` can include a <span className="red-accent"> for the highlighted words.
// `video` names a clip in public/animations to play behind a dark version of the header.
const PageHero = ({ eyebrow, title, description, actions, breadcrumbs, video, children }) => (
  <section className={`page-hero${video ? " page-hero-dark" : ""}`}>
    {video && (
      <>
        <MachineVideo name={video} className="page-hero-video" loop />
        <div className="page-hero-shade" />
      </>
    )}
    <div className="hero-grid" />
    <div style={{
      position: "absolute",
      top: "-20%",
      right: "-5%",
      width: 620,
      height: 620,
      borderRadius: "50%",
      background: "radial-gradient(circle, rgba(193,32,51,0.12), transparent 65%)",
      pointerEvents: "none",
    }} />

    <div className="container" style={{ position: "relative", zIndex: 1 }}>
      {breadcrumbs && (
        <div style={{ animation: "fadeUp 0.6s ease-out 0.05s both" }}>
          <Breadcrumbs items={breadcrumbs} />
        </div>
      )}
      {eyebrow && (
        <div className="section-label" style={{ animation: "fadeUp 0.6s ease-out 0.1s both" }}>
          {eyebrow}
        </div>
      )}
      <h1 className="page-hero-title" style={{ animation: "fadeUp 0.7s ease-out 0.15s both" }}>
        {title}
      </h1>
      {description && (
        <p className="page-hero-desc" style={{ animation: "fadeUp 0.7s ease-out 0.25s both" }}>
          {description}
        </p>
      )}
      {actions && (
        <div className="page-hero-actions" style={{ animation: "fadeUp 0.7s ease-out 0.35s both" }}>
          {actions}
        </div>
      )}
      {children}
    </div>
  </section>
);

export default PageHero;
