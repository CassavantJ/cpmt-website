import { useEffect, useRef, useState } from "react";
import { prefersStill, isSmallScreen } from "../machineMotion";
import labelData from "../explodedLabels.json";

const FRAMES = 120;
const SRC_W = 1600;
const SRC_H = 900;
const BG = "#050506";
const LABELS = Object.keys(labelData.points);

// Labels sit left or right of their dot, whichever side has more room
const side = (name) => (labelData.points[name].at(-1)[0] < 0.5 ? "l" : "r");

// Scroll-driven exploded view. The canvas is pinned while the page scrolls past it, and the
// scroll position picks one of 120 rendered frames (public/animations/explode).
const ExplodedMachine = () => {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const tagRefs = useRef([]);
  const [phase, setPhase] = useState("start"); // start | moving | labels | end
  // Without overflow: clip the page wrapper breaks sticky positioning, so fall back to a still
  const [still] = useState(() => prefersStill() || !CSS.supports("overflow", "clip"));

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const folder = `/animations/${isSmallScreen() ? "explode-sm" : "explode"}`;
    const images = [];
    let pos = still ? 1 : 0;
    let shown = -1;
    let raf = 0;
    let last = 0;
    let loading = false;
    let disposed = false;

    // Every 8th frame first so scrolling works right away, then the rest
    const order = still
      ? [FRAMES - 1]
      : [...Array(FRAMES).keys()].sort((a, b) => (a % 8 !== 0) - (b % 8 !== 0) || a - b);
    const loadNext = () => {
      const i = order.shift();
      if (i === undefined || disposed) return;
      const img = new Image();
      img.onload = () => {
        images[i] = img;
        shown = -1;
        loadNext();
      };
      img.onerror = loadNext;
      img.src = `${folder}/${String(i).padStart(3, "0")}.webp`;
    };

    const nearest = (i) => {
      for (let d = 0; d < FRAMES; d++) {
        if (images[i - d]) return i - d;
        if (images[i + d]) return i + d;
      }
      return -1;
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = canvas.clientWidth * dpr;
      canvas.height = canvas.clientHeight * dpr;
      shown = -1;
    };

    const fade = (x0, y0, x1, y1, rect) => {
      const g = ctx.createLinearGradient(x0, y0, x1, y1);
      g.addColorStop(0, BG);
      g.addColorStop(1, "rgba(5,5,6,0)");
      ctx.fillStyle = g;
      ctx.fillRect(...rect);
    };

    const paint = (want, frame) => {
      const W = canvas.width;
      const H = canvas.height;
      const wide = W > H;
      const scale = Math.max(Math.min(H / SRC_H, W / (SRC_W * 0.7)), wide ? W / SRC_W : 0);
      const w = SRC_W * scale;
      const h = SRC_H * scale;
      // On wide screens the machine sits right of center so the headline has room
      const x = (W - w) / 2 + (wide ? W * 0.115 : 0);
      const y = ((H - h) / 2) * (wide ? 1 : 0.72);
      ctx.fillStyle = BG;
      ctx.fillRect(0, 0, W, H);
      ctx.drawImage(images[frame], x, y, w, h);
      fade(0, y, 0, y + h * 0.16, [0, y - 1, W, h * 0.16]);
      fade(0, y + h, 0, y + h * 0.8, [0, y + h * 0.8, W, h * 0.2 + 1]);
      fade(x, 0, x + w * 0.14, 0, [x - 1, 0, w * 0.14 + 1, H]);
      const dpr = W / canvas.clientWidth;
      LABELS.forEach((name, k) => {
        const pts = labelData.points[name];
        const [u, v] = pts[Math.max(0, want - labelData.start)];
        const el = tagRefs.current[k];
        if (el) el.style.transform = `translate(${(x + u * w) / dpr}px, ${(y + v * h) / dpr}px)`;
      });
    };

    const tick = (now) => {
      raf = requestAnimationFrame(tick);
      const dt = last ? now - last : 16;
      last = now;
      const rect = wrap.getBoundingClientRect();
      const goal = still ? 1 : Math.min(1, Math.max(0, -rect.top / (rect.height - window.innerHeight) / 0.86));
      pos += (goal - pos) * (1 - Math.exp(-dt / 95));
      if (Math.abs(goal - pos) < 0.0005) pos = goal;
      const want = Math.round(pos * (FRAMES - 1));
      const frame = nearest(want);
      if (frame >= 0 && (frame !== shown || pos !== goal)) {
        paint(want, frame);
        shown = frame;
      }
      setPhase(pos > 0.97 ? "end" : pos > 0.86 ? "labels" : pos > 0.12 ? "moving" : "start");
    };

    // Download the frames only once the section is getting close, and draw only while it's near
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      if (!entry.isIntersecting) return;
      if (!loading) {
        loading = true;
        for (let k = 0; k < 6; k++) loadNext();
      }
      last = 0;
      raf = requestAnimationFrame(tick);
    }, { rootMargin: "1200px 0px" });

    resize();
    window.addEventListener("resize", resize);
    observer.observe(wrap);
    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, [still]);

  const labelsOn = phase === "labels" || phase === "end";

  return (
    <section ref={wrapRef} className={`exploded${still ? " exploded-still" : ""}`} aria-label="Inside a CNC machining center">
      <div className="exploded-pin">
        <canvas ref={canvasRef} role="img" aria-label="Exploded view of a vertical machining center showing the spindle, tool changer, ball screws, table, column, control, and electrical cabinet" />

        <div aria-hidden="true">
          {LABELS.map((name, k) => (
            <div
              key={name}
              ref={(el) => { tagRefs.current[k] = el; }}
              className={`exploded-tag ${side(name)}${labelsOn ? " on" : ""}`}
              style={{ transitionDelay: labelsOn ? `${k * 60}ms` : "0ms" }}
            >
              <i>{k + 1}</i>
              <b>{name}</b>
            </div>
          ))}
        </div>
        <ol className={`exploded-legend${labelsOn ? " on" : ""}`}>
          {LABELS.map((name, k) => (
            <li key={name}><i aria-hidden="true">{k + 1}</i>{name}</li>
          ))}
        </ol>

        <div className={`exploded-copy${phase === "start" || still ? "" : " off"}`}>
          <h2>We know every <span>part</span></h2>
          {!still && <p>Scroll to take the machine apart.</p>}
        </div>
        {!still && (
          <div className={`exploded-copy exploded-copy-end${phase === "end" ? "" : " off"}`} aria-hidden={phase !== "end"}>
            <p className="exploded-end-title">Down to the last <span>bearing</span></p>
          </div>
        )}
      </div>
    </section>
  );
};

export default ExplodedMachine;
