import { useTheme } from "../contexts/ThemeContext";

const GlobalStyles = () => {
  const { t, isDark } = useTheme();

  return (
    <style>{`
      * { margin: 0; padding: 0; box-sizing: border-box; }
      html { scroll-behavior: smooth; -webkit-text-size-adjust: 100%; }
      body { background: ${t.bgMain}; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; }
      img { max-width: 100%; }
      ::selection { background: rgba(193,32,51,0.85); color: #FFFFFF; }

      ::-webkit-scrollbar { width: 8px; height: 8px; }
      ::-webkit-scrollbar-track { background: ${t.scrollTrack}; }
      ::-webkit-scrollbar-thumb { background: ${isDark ? "#3F3F46" : "#D4D4D8"}; border-radius: 4px; }
      ::-webkit-scrollbar-thumb:hover { background: #C12033; }

      /* clip (not hidden) so position: sticky keeps working inside the page */
      .site-root { overflow-x: hidden; overflow-x: clip; }

      /* ---------- Accessibility ---------- */
      a:focus-visible, button:focus-visible, select:focus-visible, [tabindex]:focus-visible {
        outline: 2px solid #C12033;
        outline-offset: 3px;
        border-radius: 6px;
      }
      .skip-link {
        position: absolute;
        left: 16px;
        top: -60px;
        z-index: 2000;
        padding: 10px 18px;
        background: #C12033;
        color: #FFFFFF;
        border-radius: 8px;
        font-weight: 600;
        text-decoration: none;
        transition: top 0.2s;
      }
      .skip-link:focus { top: 12px; }

      @media (prefers-reduced-motion: reduce) {
        *, *::before, *::after {
          animation-duration: 0.01ms !important;
          animation-iteration-count: 1 !important;
          transition-duration: 0.01ms !important;
          scroll-behavior: auto !important;
        }
      }

      /* ---------- Keyframes ---------- */
      @keyframes fadeUp {
        from { opacity: 0; transform: translateY(40px); }
        to { opacity: 1; transform: translateY(0); }
      }
      @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
      }
      @keyframes slideLeft {
        from { opacity: 0; transform: translateX(60px); }
        to { opacity: 1; transform: translateX(0); }
      }
      @keyframes slideRight {
        from { opacity: 0; transform: translateX(-60px); }
        to { opacity: 1; transform: translateX(0); }
      }
      @keyframes scaleIn {
        from { opacity: 0; transform: scale(0.9); }
        to { opacity: 1; transform: scale(1); }
      }
      @keyframes marquee {
        0% { transform: translateX(0); }
        100% { transform: translateX(-50%); }
      }
      @keyframes pulse {
        0%, 100% { opacity: 0.4; }
        50% { opacity: 1; }
      }
      @keyframes gridLine {
        0% { opacity: 0; }
        50% { opacity: 0.15; }
        100% { opacity: 0; }
      }
      @keyframes heroGlow {
        0%, 100% { opacity: 0.3; transform: scale(1); }
        50% { opacity: 0.6; transform: scale(1.1); }
      }
      @keyframes menuIn {
        from { opacity: 0; transform: translateY(-8px); }
        to { opacity: 1; transform: translateY(0); }
      }

      .animate-up { animation: fadeUp 0.8s ease-out forwards; }
      .animate-in { animation: fadeIn 0.6s ease-out forwards; }
      .animate-left { animation: slideLeft 0.8s ease-out forwards; }
      .animate-right { animation: slideRight 0.8s ease-out forwards; }
      .animate-scale { animation: scaleIn 0.7s ease-out forwards; }
      .hidden-initial { opacity: 0; }
      .visible { opacity: 1; }

      /* ---------- Layout ---------- */
      .container {
        max-width: 1600px;
        margin: 0 auto;
        padding-left: clamp(20px, 5vw, 80px);
        padding-right: clamp(20px, 5vw, 80px);
      }

      /* ---------- Navigation ---------- */
      .nav-link {
        position: relative;
        color: ${t.textSecondary};
        text-decoration: none;
        font-family: 'Outfit', sans-serif;
        font-size: 15px;
        font-weight: 500;
        letter-spacing: 0.1px;
        padding: 8px 0;
        transition: color 0.25s;
      }
      .nav-link:hover, .nav-link.active { color: ${t.textPrimary}; }
      .nav-link::after {
        content: '';
        position: absolute;
        bottom: 0;
        left: 0;
        width: 0;
        height: 2px;
        border-radius: 2px;
        background: #C12033;
        transition: width 0.3s;
      }
      .nav-link:hover::after, .nav-link.active::after { width: 100%; }

      .nav-on-dark .nav-link { color: rgba(255,255,255,0.72); }
      .nav-on-dark .nav-link:hover, .nav-on-dark .nav-link.active { color: #FFFFFF; }
      .nav-on-dark .hamburger span { background: #FFFFFF; }
      .nav-on-dark .icon-btn { color: rgba(255,255,255,0.8); border-color: rgba(255,255,255,0.25); }

      .icon-btn {
        background: none;
        border: 1px solid ${t.borderPrimary};
        border-radius: 10px;
        width: 40px;
        height: 40px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        color: ${t.textSecondary};
        transition: all 0.25s;
      }
      .icon-btn:hover { color: #C12033; border-color: ${t.accentBorder}; }

      .red-accent { color: #C12033; }
      .mono { font-family: 'Space Mono', monospace; }

      .hero-grid {
        position: absolute;
        inset: 0;
        background-image:
          linear-gradient(${t.heroGrid} 1px, transparent 1px),
          linear-gradient(90deg, ${t.heroGrid} 1px, transparent 1px);
        background-size: 60px 60px;
        mask-image: radial-gradient(ellipse 70% 60% at 50% 50%, black, transparent);
        -webkit-mask-image: radial-gradient(ellipse 70% 60% at 50% 50%, black, transparent);
        pointer-events: none;
      }

      /* ---------- Page hero (interior pages) ---------- */
      .page-hero {
        position: relative;
        overflow: hidden;
        padding: 148px 0 clamp(56px, 7vw, 88px);
        background: ${t.bgSection};
        border-bottom: 1px solid ${t.borderDivider};
      }
      .page-hero .hero-grid {
        mask-image: radial-gradient(ellipse 60% 80% at 80% 20%, black, transparent);
        -webkit-mask-image: radial-gradient(ellipse 60% 80% at 80% 20%, black, transparent);
      }
      .page-hero-title {
        font-size: clamp(40px, 6vw, 72px);
        font-weight: 900;
        letter-spacing: -0.04em;
        line-height: 1.02;
        max-width: 900px;
      }
      .page-hero-desc {
        font-size: clamp(17px, 1.6vw, 20px);
        color: ${t.textSecondary};
        line-height: 1.65;
        max-width: 640px;
        margin-top: 22px;
      }
      .page-hero-actions {
        display: flex;
        gap: 12px;
        flex-wrap: wrap;
        margin-top: 36px;
      }

      .breadcrumbs {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
        margin-bottom: 28px;
        font-family: 'Space Mono', monospace;
        font-size: 12px;
        letter-spacing: 0.5px;
      }
      .breadcrumbs a { color: ${t.textTertiary}; text-decoration: none; transition: color 0.2s; }
      .breadcrumbs a:hover { color: #C12033; }
      .breadcrumbs .sep { color: ${t.textMuted}; }
      .breadcrumbs .current { color: #C12033; }

      /* ---------- Section headings ---------- */
      .section-label {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        font-family: 'Space Mono', monospace;
        font-size: 12px;
        font-weight: 700;
        letter-spacing: 3px;
        text-transform: uppercase;
        color: #C12033;
        margin-bottom: 16px;
      }
      .section-label::before {
        content: '';
        width: 18px;
        height: 2px;
        border-radius: 2px;
        background: #C12033;
        flex-shrink: 0;
      }
      .section-title {
        font-size: clamp(32px, 4.4vw, 52px);
        font-weight: 800;
        letter-spacing: -0.035em;
        line-height: 1.08;
      }
      .section-desc {
        color: ${t.textTertiary};
        font-size: 16px;
        line-height: 1.7;
        max-width: 560px;
        margin-top: 14px;
      }

      /* ---------- Cards ---------- */
      .machine-card {
        background: ${t.bgCard};
        border: 1px solid ${t.borderPrimary};
        border-radius: 16px;
        padding: 28px;
        box-shadow: ${t.shadowCard};
        transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        cursor: pointer;
        position: relative;
        overflow: hidden;
      }
      .machine-card::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        height: 3px;
        background: linear-gradient(90deg, #C12033, #E8475A);
        opacity: 0;
        transition: opacity 0.4s;
      }
      .machine-card:hover {
        border-color: ${t.accentBorder};
        transform: translateY(-6px);
        box-shadow: ${t.shadowCardHover};
      }
      .machine-card:hover::before { opacity: 1; }

      .service-card {
        background: ${t.bgCard};
        border: 1px solid ${t.borderPrimary};
        border-radius: 16px;
        padding: 36px;
        box-shadow: ${t.shadowCard};
        transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        cursor: pointer;
        position: relative;
        overflow: hidden;
      }
      .service-card:hover {
        border-color: ${t.accentBorder};
        transform: translateY(-4px);
        box-shadow: ${t.shadowCardHover};
      }

      .icon-badge {
        width: 48px;
        height: 48px;
        border-radius: 12px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        background: ${t.accentSoft};
        color: #C12033;
        border: 1px solid ${t.accentBorder};
      }
      .icon-badge-solid {
        background: #C12033;
        color: #FFFFFF;
        border-color: #C12033;
        box-shadow: 0 8px 20px rgba(193,32,51,0.3);
      }

      .check-list {
        list-style: none;
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
      .check-list li {
        display: flex;
        align-items: flex-start;
        gap: 12px;
        font-size: 14px;
        line-height: 1.55;
        color: ${t.textSecondary};
      }
      .check-list svg { color: #C12033; flex-shrink: 0; margin-top: 2px; }

      .cat-btn {
        padding: 10px 22px;
        border-radius: 100px;
        border: 1px solid ${t.borderPrimary};
        background: ${t.bgCard};
        color: ${t.textSecondary};
        font-family: 'Outfit', sans-serif;
        font-size: 14px;
        font-weight: 500;
        cursor: pointer;
        transition: all 0.25s;
      }
      .cat-btn:hover { border-color: #C12033; color: ${t.textPrimary}; }
      .cat-btn-active, .cat-btn-active:hover {
        background: #C12033;
        border-color: #C12033;
        color: #FAFAFA;
      }

      /* ---------- Buttons ---------- */
      .cta-primary, .cta-outline {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 10px;
        padding: 15px 30px;
        border-radius: 10px;
        font-family: 'Outfit', sans-serif;
        font-size: 15px;
        font-weight: 600;
        letter-spacing: 0.2px;
        line-height: 1.2;
        cursor: pointer;
        transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
        text-decoration: none;
        white-space: nowrap;
      }
      .cta-primary {
        background: #C12033;
        color: #FFFFFF;
        border: 1px solid #C12033;
        box-shadow: 0 1px 2px rgba(0,0,0,0.12), inset 0 1px 0 rgba(255,255,255,0.12);
      }
      .cta-primary:hover {
        background: #A51B2B;
        border-color: #A51B2B;
        transform: translateY(-2px);
        box-shadow: 0 12px 32px rgba(193,32,51,0.3);
      }
      .cta-primary:disabled { cursor: not-allowed; transform: none; box-shadow: none; }
      .cta-outline {
        background: transparent;
        color: ${t.textPrimary};
        border: 1px solid ${t.borderSecondary};
      }
      .cta-outline:hover { border-color: #C12033; color: #C12033; transform: translateY(-2px); }
      .cta-on-dark { color: #FFFFFF; border-color: rgba(255,255,255,0.3); }
      .cta-on-dark:hover { color: #FFFFFF; border-color: #FFFFFF; background: rgba(255,255,255,0.06); }
      .btn-sm { padding: 10px 20px; font-size: 14px; }

      .text-link {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        color: #C12033;
        font-weight: 600;
        font-size: 14px;
        text-decoration: none;
      }
      .text-link svg { transition: transform 0.25s; }
      .text-link:hover svg { transform: translateX(4px); }

      /* ---------- Forms ---------- */
      .field-label {
        display: block;
        font-size: 13px;
        font-weight: 600;
        color: ${t.textSecondary};
        margin-bottom: 8px;
      }
      .field-label .req { color: #C12033; margin-left: 2px; }
      .input-field {
        width: 100%;
        padding: 14px 16px;
        background: ${t.bgMain};
        border: 1px solid ${t.borderSecondary};
        border-radius: 10px;
        color: ${t.textPrimary};
        font-family: 'Outfit', sans-serif;
        font-size: 16px;
        transition: border-color 0.2s, box-shadow 0.2s;
        outline: none;
      }
      .input-field:hover { border-color: ${t.textMuted}; }
      .input-field:focus { border-color: #C12033; box-shadow: 0 0 0 4px ${t.accentSoft}; }
      .input-field::placeholder { color: ${t.textMuted}; }
      .input-field[aria-invalid="true"] { border-color: #C12033; }
      .field-error { color: #C12033; font-size: 13px; margin-top: 6px; }
      .sr-only {
        position: absolute;
        width: 1px;
        height: 1px;
        padding: 0;
        margin: -1px;
        overflow: hidden;
        clip: rect(0, 0, 0, 0);
        white-space: nowrap;
        border: 0;
      }
      .file-drop {
        display: flex;
        align-items: center;
        gap: 14px;
        padding: 16px;
        border: 1px dashed ${t.borderSecondary};
        border-radius: 10px;
        background: ${t.bgMain};
        cursor: pointer;
        transition: border-color 0.2s, background 0.2s;
      }
      .file-drop:hover { border-color: #C12033; background: ${t.accentSoft}; }
      .file-drop:focus-within { outline: 2px solid #C12033; outline-offset: 3px; }
      .file-drop[data-invalid="true"] { border-color: #C12033; }
      select.input-field {
        appearance: none;
        -webkit-appearance: none;
        background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8' fill='none'%3E%3Cpath d='M1 1.5L6 6.5L11 1.5' stroke='%2371717A' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
        background-repeat: no-repeat;
        background-position: right 16px center;
        padding-right: 44px;
      }

      /* ---------- CTA panel ---------- */
      .cta-panel {
        position: relative;
        overflow: hidden;
        border-radius: 24px;
        background: ${t.panelBg};
        border: 1px solid ${t.panelBorder};
        color: #FAFAFA;
        padding: clamp(48px, 7vw, 88px) clamp(24px, 6vw, 80px);
        text-align: center;
      }
      .cta-panel .hero-grid {
        background-image:
          linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px);
      }

      .brand-scroll {
        display: flex;
        gap: 60px;
        animation: marquee 40s linear infinite;
        white-space: nowrap;
      }

      .industry-chip {
        display: flex;
        align-items: center;
        gap: 16px;
        padding: 20px 28px;
        background: ${t.bgCard};
        border: 1px solid ${t.borderPrimary};
        border-radius: 12px;
        transition: all 0.3s;
        cursor: default;
      }
      .industry-chip:hover {
        border-color: #C1203340;
        background: ${t.bgCardHover};
      }

      /* ---------- Grids ---------- */
      .category-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 20px;
      }
      @media (max-width: 900px) {
        .category-grid { grid-template-columns: repeat(2, 1fr); }
      }
      @media (max-width: 560px) {
        .category-grid { grid-template-columns: 1fr; }
      }

      .services-grid { grid-template-columns: repeat(3, 1fr); }
      @media (max-width: 1100px) {
        .services-grid { grid-template-columns: repeat(2, 1fr) !important; }
      }
      @media (max-width: 700px) {
        .services-grid { grid-template-columns: 1fr !important; }
      }

      .support-grid { grid-template-columns: repeat(2, 1fr); }
      @media (max-width: 700px) {
        .support-grid { grid-template-columns: 1fr !important; }
      }

      .machines-grid { grid-template-columns: repeat(3, 1fr); }
      @media (max-width: 1100px) {
        .machines-grid { grid-template-columns: repeat(2, 1fr) !important; }
      }
      @media (max-width: 700px) {
        .machines-grid { grid-template-columns: 1fr !important; }
      }

      .two-col-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 16px;
      }
      @media (max-width: 700px) {
        .two-col-grid { grid-template-columns: 1fr; }
      }

      .contact-layout {
        display: grid;
        grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
        gap: clamp(32px, 5vw, 72px);
        align-items: start;
      }
      @media (max-width: 960px) {
        .contact-layout { grid-template-columns: 1fr; }
      }

      .form-row {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 16px;
      }
      @media (max-width: 560px) {
        .form-row { grid-template-columns: 1fr; }
      }

      .process-timeline {
        display: grid;
        gap: 0;
        position: relative;
      }
      .process-timeline .process-line { display: block; }
      @media (max-width: 700px) {
        .process-timeline {
          grid-template-columns: 1fr !important;
          gap: 32px;
        }
        .process-timeline .process-line { display: none; }
      }

      /* Wide spec tables scroll sideways on small screens instead of squashing */
      .table-scroll {
        overflow-x: auto;
        -webkit-overflow-scrolling: touch;
      }
      .table-scroll > * { min-width: calc(var(--cols, 4) * 130px); }

      /* ---------- 3D machine animations ---------- */
      .motion-btn {
        position: absolute;
        z-index: 2;
        right: clamp(20px, 5vw, 80px);
        bottom: clamp(28px, 5vw, 56px);
        width: 44px;
        height: 44px;
        display: grid;
        place-items: center;
        border-radius: 50%;
        border: 1px solid rgba(255,255,255,0.25);
        background: rgba(9,9,11,0.55);
        color: rgba(255,255,255,0.85);
        backdrop-filter: blur(8px);
        -webkit-backdrop-filter: blur(8px);
        cursor: pointer;
        transition: all 0.25s;
      }
      .motion-btn:hover { background: #C12033; border-color: #C12033; color: #FFFFFF; }

      .home-hero {
        position: relative;
        z-index: 0;
        min-height: 100svh;
        display: flex;
        align-items: flex-end;
        overflow: hidden;
        padding: 120px 0 clamp(28px, 5vw, 56px);
        background: #09090B;
      }
      .home-hero-text { max-width: min(46vw, 640px); }
      .home-hero-text p { max-width: min(520px, 34vw); }
      .hero-machine { position: absolute; inset: 0; }
      .hero-machine video, .hero-machine img {
        position: absolute;
        top: 46%;
        right: -18%;
        width: min(106%, 182vh);
        max-width: none;
        transform: translateY(-50%);
        -webkit-mask-image: radial-gradient(ellipse 62% 70% at 52% 52%, #000 55%, transparent);
        mask-image: radial-gradient(ellipse 62% 70% at 52% 52%, #000 55%, transparent);
      }
      .hero-shade {
        position: absolute;
        inset: 0;
        pointer-events: none;
        background:
          linear-gradient(90deg, rgba(9,9,11,0.82) 0%, rgba(9,9,11,0.45) 32%, transparent 52%),
          linear-gradient(to bottom, rgba(9,9,11,0.88) 0%, rgba(9,9,11,0.7) 9%, transparent 20%, transparent 72%, rgba(9,9,11,0.7) 100%);
      }

      .page-hero-dark {
        z-index: 0;
        min-height: min(82svh, 760px);
        display: flex;
        align-items: center;
        background: #09090B;
        border-bottom-color: #1C1C20;
      }
      .page-hero-dark > .container { width: 100%; }
      .page-hero-dark .page-hero-title { color: #FAFAFA; max-width: 640px; }
      .page-hero-dark .red-accent { color: #E8475A; }
      .page-hero-dark .page-hero-desc { color: rgba(255,255,255,0.75); max-width: 480px; }
      .page-hero-dark .breadcrumbs a { color: rgba(255,255,255,0.6); }
      .page-hero-dark .breadcrumbs .sep { color: rgba(255,255,255,0.35); }
      .page-hero-dark .breadcrumbs .current, .page-hero-dark .section-label { color: #E8475A; }
      .page-hero-video { position: absolute; inset: 0; }
      .page-hero-video video, .page-hero-video img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        display: block;
        transform: translateX(11%);
        -webkit-mask-image: linear-gradient(90deg, transparent, #000 26%);
        mask-image: linear-gradient(90deg, transparent, #000 26%);
      }
      .page-hero-shade {
        position: absolute;
        inset: 0;
        pointer-events: none;
        background:
          linear-gradient(90deg, rgba(9,9,11,0.94) 0%, rgba(9,9,11,0.62) 40%, transparent 72%),
          linear-gradient(to bottom, rgba(9,9,11,0.6) 0%, transparent 24%);
      }

      @media (max-width: 1240px) {
        /* lift the replay button clear of the stats strip */
        .hero-machine .motion-btn { bottom: 176px; }
      }
      @media (max-width: 900px) {
        /* phones: the machine plays on top, the words sit under it */
        .home-hero, .page-hero-dark { display: block; min-height: 0; }
        .home-hero { padding-top: 70px; }
        .page-hero-dark { padding-top: 70px; }
        .home-hero-text { max-width: none; margin-top: -8px; }
        .home-hero-text p { max-width: none; }
        .hero-machine, .page-hero-video { position: relative; inset: auto; }
        .hero-machine video, .hero-machine img, .page-hero-video video, .page-hero-video img {
          position: static;
          transform: none;
          width: 100%;
          height: auto;
          aspect-ratio: 4 / 3;
          object-fit: cover;
          -webkit-mask-image: linear-gradient(#000 80%, transparent);
          mask-image: linear-gradient(#000 80%, transparent);
        }
        .hero-shade, .page-hero-shade { display: none; }
        .page-hero-dark > .container { margin-top: 8px; }
        .motion-btn, .hero-machine .motion-btn { bottom: 14px; }
      }

      .exploded { position: relative; height: 340vh; background: #050506; color: #FAFAFA; }
      .exploded-pin { position: sticky; top: 0; height: 100vh; height: 100svh; overflow: hidden; }
      .exploded-pin canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
      .exploded-still { height: auto; }
      .exploded-still .exploded-pin { position: relative; }

      .exploded-copy {
        position: absolute;
        left: clamp(20px, 5vw, 80px);
        bottom: clamp(32px, 8vh, 88px);
        max-width: 460px;
        transition: opacity 0.35s, transform 0.35s;
      }
      .exploded-copy.off { opacity: 0; transform: translateY(18px); pointer-events: none; }
      .exploded-copy h2 { font-size: clamp(38px, 5.4vw, 80px); font-weight: 900; letter-spacing: -0.04em; line-height: 1; }
      .exploded-copy h2 + p { margin-top: 16px; font-size: clamp(16px, 1.5vw, 19px); color: rgba(255,255,255,0.72); }
      .exploded-copy span { color: #E8475A; }
      .exploded-copy-end { bottom: auto; top: clamp(104px, 16vh, 160px); max-width: 300px; }
      .exploded-end-title { font-size: clamp(30px, 3vw, 46px); font-weight: 900; letter-spacing: -0.04em; line-height: 1.02; }

      .exploded-tag { position: absolute; left: 0; top: 0; opacity: 0; transition: opacity 0.4s; pointer-events: none; }
      .exploded-tag.on { opacity: 1; }
      .exploded-tag i {
        position: absolute;
        left: -4.5px;
        top: -4.5px;
        width: 9px;
        height: 9px;
        border-radius: 50%;
        background: #E8475A;
        box-shadow: 0 0 0 4px rgba(232,71,90,0.25);
        font-size: 0;
      }
      .exploded-tag b {
        position: absolute;
        top: -15px;
        white-space: nowrap;
        padding: 6px 11px;
        border-radius: 7px;
        background: rgba(16,16,20,0.86);
        border: 1px solid rgba(255,255,255,0.12);
        font-size: 13px;
        font-weight: 600;
        line-height: 1.3;
      }
      .exploded-tag::after { content: ''; position: absolute; top: -0.5px; width: 28px; height: 1px; background: rgba(232,71,90,0.8); }
      .exploded-tag.r b { left: 34px; }
      .exploded-tag.l b { right: 34px; }
      .exploded-tag.r::after { left: 6px; }
      .exploded-tag.l::after { right: 6px; }
      .exploded-legend { display: none; }

      @media (max-width: 800px) {
        .exploded { height: 280vh; }
        .exploded-still { height: auto; }
        .exploded-copy { right: clamp(20px, 5vw, 80px); bottom: 32px; max-width: none; }
        .exploded-copy-end { top: 96px; bottom: auto; }
        .exploded-still .exploded-copy { top: 72px; bottom: auto; }
        /* numbered dots on the machine, names in a list underneath */
        .exploded-tag b, .exploded-tag::after { display: none; }
        .exploded-tag i, .exploded-legend i {
          width: 20px;
          height: 20px;
          display: grid;
          place-items: center;
          border-radius: 50%;
          background: #C12033;
          color: #FFFFFF;
          font: 700 11px/1 'Outfit', sans-serif;
        }
        .exploded-tag i { left: -10px; top: -10px; box-shadow: 0 0 0 2px rgba(9,9,11,0.8); }
        .exploded-legend {
          position: absolute;
          left: clamp(20px, 5vw, 80px);
          right: clamp(20px, 5vw, 80px);
          top: 63%;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 14px 16px;
          list-style: none;
          opacity: 0;
          transition: opacity 0.4s;
        }
        .exploded-legend.on { opacity: 1; }
        .exploded-legend li { display: flex; align-items: center; gap: 10px; font-size: 14px; font-weight: 500; line-height: 1.25; }
        .exploded-legend i { flex: none; }
      }

      /* ---------- Home hero ---------- */
      .hero-stats {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        border: 1px solid rgba(255,255,255,0.12);
        border-radius: 16px;
        background: rgba(10,10,12,0.45);
        backdrop-filter: blur(14px);
        -webkit-backdrop-filter: blur(14px);
        overflow: hidden;
      }
      .hero-stats > div {
        padding: 22px 24px;
        border-left: 1px solid rgba(255,255,255,0.1);
      }
      .hero-stats > div:first-child { border-left: none; }
      @media (max-width: 760px) {
        .hero-stats { grid-template-columns: repeat(2, 1fr); }
        .hero-stats > div:nth-child(3) { border-left: none; }
        .hero-stats > div:nth-child(n+3) { border-top: 1px solid rgba(255,255,255,0.1); }
      }

      .stat-block {
        text-align: center;
        padding: 32px;
      }

      .divider-red {
        width: 48px;
        height: 3px;
        background: #C12033;
        border-radius: 2px;
      }

      /* ---------- Mobile nav ---------- */
      .hamburger {
        display: none;
        flex-direction: column;
        gap: 5px;
        cursor: pointer;
        background: none;
        border: none;
        padding: 10px;
        z-index: 1001;
      }
      .hamburger span {
        display: block;
        width: 24px;
        height: 2px;
        border-radius: 2px;
        background: ${t.textPrimary};
        transition: all 0.3s;
      }

      @media (max-width: 1080px) {
        .hamburger { display: flex; position: relative; z-index: 1002; }
        .desktop-nav { display: none !important; }
        .mobile-menu {
          position: fixed;
          inset: 0;
          width: 100vw;
          height: 100dvh;
          background: ${t.mobileBg};
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          z-index: 1001;
          display: flex;
          flex-direction: column;
          padding: 104px clamp(24px, 6vw, 48px) 40px;
          overflow-y: auto;
          animation: menuIn 0.25s ease-out;
        }
        .mobile-menu .nav-link {
          font-size: 26px;
          font-weight: 700;
          letter-spacing: -0.5px;
          padding: 14px 0;
          border-bottom: 1px solid ${t.borderPrimary};
          color: ${t.textPrimary};
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .mobile-menu .nav-link::after { display: none; }
        .mobile-menu .nav-link.active { color: #C12033; }
      }

      @media (max-width: 560px) {
        .cta-primary, .cta-outline { padding: 14px 22px; }
      }
    `}</style>
  );
};

export default GlobalStyles;
