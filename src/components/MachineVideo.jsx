import { useEffect, useRef, useState } from "react";
import { LuPause, LuPlay, LuRotateCcw } from "react-icons/lu";
import { prefersStill, isSmallScreen } from "../machineMotion";

// Background clip from public/animations: <name>.mp4 with <name>-sm.mp4 for phones and
// <name>-start.webp / <name>-end.webp stills. Plays once, or fades back to the start with
// `loop`. Visitors who prefer less motion, or whose browser blocks autoplay, get the last frame.
const MachineVideo = ({ name, className, loop = false }) => {
  const ref = useRef(null);
  const timers = useRef([]);
  const userPaused = useRef(false);
  const [still, setStill] = useState(prefersStill);
  const [state, setState] = useState("paused"); // playing | paused | ended
  const [faded, setFaded] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (still || !video) return;
    video.muted = true;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) {
        video.pause();
      } else if (!userPaused.current && !video.ended) {
        // AbortError just means a pause interrupted play(); anything else is blocked autoplay
        video.play().catch((err) => err.name !== "AbortError" && setStill(true));
      }
    }, { threshold: 0.15 });
    observer.observe(video);
    return () => {
      observer.disconnect();
      timers.current.forEach(clearTimeout);
    };
  }, [still]);

  const restart = () => {
    const video = ref.current;
    if (!video) return;
    userPaused.current = false;
    video.currentTime = 0;
    video.play().catch(() => {});
    setFaded(false);
  };

  const handleEnded = () => {
    if (!loop) {
      setState("ended");
      return;
    }
    timers.current = [setTimeout(() => setFaded(true), 1200), setTimeout(restart, 1800)];
  };

  const toggle = () => {
    const video = ref.current;
    if (state === "ended") restart();
    else if (state === "playing") {
      userPaused.current = true;
      video.pause();
    } else {
      userPaused.current = false;
      video.play().catch(() => {});
    }
  };

  if (still) {
    return (
      <div className={className}>
        <img src={`/animations/${name}-end.webp`} alt="" />
      </div>
    );
  }

  const [Icon, label] = {
    playing: [LuPause, "Pause animation"],
    paused: [LuPlay, "Play animation"],
    ended: [LuRotateCcw, "Replay animation"],
  }[state];

  return (
    <div className={className}>
      <video
        ref={ref}
        src={`/animations/${name}${isSmallScreen() ? "-sm" : ""}.mp4`}
        poster={`/animations/${name}-start.webp`}
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
        tabIndex={-1}
        style={{ opacity: faded ? 0 : 1, transition: "opacity 0.5s" }}
        onPlay={() => setState("playing")}
        onPause={(e) => !e.currentTarget.ended && setState("paused")}
        onEnded={handleEnded}
        onError={() => setStill(true)}
      />
      <button type="button" className="motion-btn" onClick={toggle} aria-label={label}>
        <Icon size={16} />
      </button>
    </div>
  );
};

export default MachineVideo;
