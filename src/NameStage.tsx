import { useEffect, useRef } from "react";
import { portfolio } from "./content";
import "./name-stage.css";

export function NameStage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [first, ...rest] = portfolio.name.toUpperCase().split(" ");
  const last = rest.join(" ");

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const glyphs = Array.from(stage.querySelectorAll<HTMLElement>(".name-glyph"));
    let centers: { x: number; y: number }[] = [];
    let bounds = stage.getBoundingClientRect();
    let x = 0, y = 0, targetX = 0, targetY = 0, strength = 0;
    let active = false, pulseUntil = 0, frame = 0;

    const measure = () => {
      bounds = stage.getBoundingClientRect();
      centers = glyphs.map(glyph => {
        const rect = glyph.getBoundingClientRect();
        return { x: rect.left - bounds.left + rect.width / 2, y: rect.top - bounds.top + rect.height / 2 };
      });
    };
    const render = (time: number) => {
      frame = 0;
      const touching = time < pulseUntil;
      const goal = !motion.matches && (active || touching) ? 1 : 0;
      strength += (goal - strength) * .14;
      x += (targetX - x) * .2;
      y += (targetY - y) * .2;
      stage.style.setProperty("--stage-x", x + "px");
      stage.style.setProperty("--stage-y", y + "px");
      stage.style.setProperty("--stage-strength", String(strength));
      const radius = Math.min(300, Math.max(145, bounds.width * .36));
      glyphs.forEach((glyph, i) => {
        const center = centers[i];
        if (!center) return;
        const dx = center.x - x, dy = center.y - y;
        const distance = Math.hypot(dx, dy);
        const influence = Math.max(0, 1 - distance / radius) * strength;
        const wave = Math.sin(distance * .045 - time * .004);
        const push = influence * (24 + 15 * wave);
        const angle = distance > 1 ? Math.atan2(dy, dx) : 0;
        glyph.style.setProperty("--dx", Math.cos(angle) * push + "px");
        glyph.style.setProperty("--dy", Math.sin(angle) * push + "px");
        glyph.style.setProperty("--rotation", (Math.sin(angle) * influence * 13) + "deg");
        glyph.style.setProperty("--stretch", String(1 + influence * .1));
        glyph.style.setProperty("--glitch", influence * 5 + "px");
      });
      if (goal || strength > .005) frame = requestAnimationFrame(render);
      else {
        stage.style.setProperty("--stage-strength", "0");
        glyphs.forEach(glyph => glyph.removeAttribute("style"));
      }
    };
    const start = () => { if (!frame) frame = requestAnimationFrame(render); };
    const locate = (event: PointerEvent) => {
      bounds = stage.getBoundingClientRect();
      targetX = event.clientX - bounds.left;
      targetY = event.clientY - bounds.top;
    };
    const enter = (event: PointerEvent) => {
      if (motion.matches || event.pointerType === "touch") return;
      measure();
      locate(event);
      x = targetX; y = targetY; active = true; start();
    };
    const move = (event: PointerEvent) => {
      if (motion.matches) return;
      if (event.pointerType === "touch") {
        if (performance.now() >= pulseUntil) return;
      } else active = true;
      locate(event); start();
    };
    const down = (event: PointerEvent) => {
      if (motion.matches || event.pointerType !== "touch") return;
      measure(); locate(event); x = targetX; y = targetY;
      pulseUntil = performance.now() + 750; start();
    };
    const leave = () => { active = false; start(); };
    const stop = () => { active = false; pulseUntil = 0; start(); };
    const resize = () => measure();
    measure();
    stage.addEventListener("pointerenter", enter);
    stage.addEventListener("pointermove", move, { passive: true });
    stage.addEventListener("pointerdown", down, { passive: true });
    stage.addEventListener("pointerleave", leave);
    stage.addEventListener("pointercancel", stop);
    window.addEventListener("resize", resize);
    motion.addEventListener("change", stop);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      stage.removeEventListener("pointerenter", enter);
      stage.removeEventListener("pointermove", move);
      stage.removeEventListener("pointerdown", down);
      stage.removeEventListener("pointerleave", leave);
      stage.removeEventListener("pointercancel", stop);
      window.removeEventListener("resize", resize);
      motion.removeEventListener("change", stop);
    };
  }, []);

  const letters = (word: string) => Array.from(word).map((letter, i) =>
    <span className="name-glyph" key={i}><span>{letter === " " ? "\u00a0" : letter}</span></span>
  );
  const echoes = Array.from({ length: 5 }, (_, i) => <div key={i}>{portfolio.name.toUpperCase()} · </div>);
  return <div className="name-stage" ref={stageRef}>
    <div className="name-echo name-echo-base" aria-hidden="true">{echoes}</div>
    <div className="name-echo name-echo-light" aria-hidden="true">{echoes}</div>
    <div className="stage-role"><span className="accent-dash"/> {portfolio.role}</div>
    <h1 id="hero-title" className="stage-title" aria-label={portfolio.name}>
      <span className="name-line" aria-hidden="true">{letters(first)}</span>
      <span className="name-line surname" aria-hidden="true">{letters(last)}</span>
    </h1>
    <div className="stage-hint" aria-hidden="true"><span className="mouse-hint">Move across the name</span><span className="touch-hint">Tap the name</span></div>
  </div>;
}
