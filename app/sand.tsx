"use client";
import { useEffect, useRef, type ReactNode } from "react";
import "./vista.css";

export default function Sand({ children }: { children: ReactNode }) {
  const scene = useRef<HTMLElement>(null);
  useEffect(() => {
    const element = scene.current!;
    const track = element.parentElement!;
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    let frame = 0;
    function update() {
      frame = 0;
      const distance = track.offsetHeight - element.offsetHeight;
      const progress =
        motion.matches && distance > 0
          ? Math.min(
              1,
              Math.max(0, -track.getBoundingClientRect().top / distance),
            )
          : 0;
      element.style.setProperty("--progress", String(progress));
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    motion.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      motion.removeEventListener("change", schedule);
    };
  }, []);
  return (
    <div className="vistaTrack">
      <section className="vista" ref={scene}>
        <div className="sky" />
        <div className="mast">
          <div className="descriptor">AI-native software company</div>
          <div className="wordmark" aria-hidden="true">
            Seereen <em>AI</em>
          </div>
        </div>
        <h1>
          Engineering <em>Intelligence</em>
          <br />
          Into Business
        </h1>
        <div className="ridge" />
        {children}
      </section>
    </div>
  );
}
