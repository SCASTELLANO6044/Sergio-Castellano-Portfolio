"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export function ProjectField({ children }: { children: ReactNode }) {
  const room = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const syncMotion = useRef<(paused: boolean) => void>(null);

  useEffect(() => {
    const scene = room.current!;
    const stage = scene.parentElement!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const events = new AbortController();
    const options = { signal: events.signal };
    let frame = 0,
      x = 0,
      y = 0,
      aimX = 0,
      aimY = 0,
      last = 0;
    let drag: { x: number; y: number; id: number } | undefined;
    let moved = false,
      stopped = false;
    const clamp = (n: number) => Math.max(-1, Math.min(1, n));

    function animate(time: number) {
      const ease = 1 - Math.exp(-Math.min(time - last, 48) / (drag ? 70 : 320));
      last = time;
      x += (aimX + Math.sin(time / 3700) * 0.11 - x) * ease;
      y += (aimY + Math.cos(time / 4500) * 0.1 - y) * ease;
      scene.style.transform = `translate3d(${x * 5.2}%,${y * 5.6}%,0) rotateY(${x * 5}deg) rotateX(${-y * 5}deg)`;
      frame = requestAnimationFrame(animate);
    }
    function sync() {
      cancelAnimationFrame(frame);
      if (reduced.matches) scene.style.removeProperty("transform");
      else if (!document.hidden && !stopped)
        frame = requestAnimationFrame(animate);
    }
    stage.addEventListener(
      "pointerdown",
      (e) => {
        if (!e.isPrimary || e.button !== 0) return;
        drag = { x: e.clientX, y: e.clientY, id: e.pointerId };
        moved = false;
      },
      options,
    );
    stage.addEventListener(
      "pointermove",
      (e) => {
        if (!e.isPrimary || stopped || reduced.matches) return;
        if (drag && drag.id === e.pointerId) {
          const dx = e.clientX - drag.x,
            dy = e.clientY - drag.y;
          if (!moved && Math.hypot(dx, dy) < 6) return;
          if (!moved && e.isTrusted) stage.setPointerCapture(e.pointerId);
          moved = true;
          stage.classList.add("dragging");
          aimX = clamp(aimX + (dx * 4) / innerWidth);
          aimY = clamp(aimY + (dy * 4) / innerHeight);
          drag.x = e.clientX;
          drag.y = e.clientY;
        } else if (e.pointerType === "mouse") {
          aimX = 0.85 - (e.clientX / innerWidth) * 1.7;
          aimY = 0.85 - (e.clientY / innerHeight) * 1.7;
        }
      },
      options,
    );
    function release() {
      drag = undefined;
      stage.classList.remove("dragging");
    }
    stage.addEventListener("pointerup", release, options);
    stage.addEventListener("pointercancel", release, options);
    stage.addEventListener("lostpointercapture", release, options);
    window.addEventListener("blur", release, options);
    stage.addEventListener(
      "pointerleave",
      () => {
        if (!drag) aimX = aimY = 0;
      },
      options,
    );
    stage.addEventListener(
      "click",
      (e) => {
        if (moved && e.detail) e.preventDefault();
      },
      options,
    );
    document.addEventListener("visibilitychange", sync, options);
    reduced.addEventListener("change", sync, options);
    syncMotion.current = (value) => {
      stopped = value;
      sync();
    };
    return () => {
      events.abort();
      cancelAnimationFrame(frame);
    };
  }, []);
  useEffect(() => syncMotion.current?.(paused), [paused]);

  return (
    <>
      <div className="stage" aria-label="Project gallery" role="region">
        <div className="room" ref={room}>
          {children}
        </div>
      </div>
      <button
        className="pause"
        aria-label={paused ? "Resume motion" : "Pause motion"}
        aria-pressed={paused}
        onClick={() => setPaused(!paused)}
      >
        <svg
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d={paused ? "M2 0L12 6 2 12Z" : "M2 1H5V11H2ZM7 1H10V11H7Z"} />
        </svg>
      </button>
    </>
  );
}
