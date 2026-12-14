"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useState } from "react";
import type { Slide } from "@/lib/portfolio";

function position(offset: number, count: number) {
  if (offset === 0) return "center";
  if (offset === 1) return "next";
  if (offset === count - 1) return "previous";
  return offset < count / 2 ? "after" : "before";
}

export function Exhibit({ slides }: { slides: Slide[] }) {
  const [active, setActive] = useState(0);
  const count = slides.length;
  const current = slides[active];

  useLayoutEffect(() => {
    const photo = location.hash.slice(1);
    const index = slides.findIndex(
      (slide) => slide.image === `/images/${photo}.webp`,
    );
    setActive(Math.max(0, index));
    document.querySelector(".strip [aria-current]")?.scrollIntoView({
      inline: "center",
      block: "nearest",
    });
  }, [slides]);

  function step(by: number) {
    setActive((i) => (i + by + count) % count);
  }

  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === "Escape") location.assign("/");
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [count]);

  return (
    <section aria-label="Project details">
      <div className="slides">
        {slides.map(({ image, title, alt }, i) => {
          const side = position((i - active + count) % count, count);
          return (
            <button
              key={i}
              className={`slide ${side}`}
              tabIndex={-1}
              disabled={count === 1}
              aria-hidden={i !== active}
              onClick={() => step(side === "previous" ? -1 : 1)}
            >
              {image ? (
                <Image
                  src={image}
                  width={1200}
                  height={750}
                  alt={alt ?? title}
                  loading="eager"
                />
              ) : (
                <span className="placard">{title}</span>
              )}
            </button>
          );
        })}
      </div>
      {count > 1 && (
        <>
          <button
            className="prev"
            onClick={() => step(-1)}
            aria-label="Previous slide"
          >
            ←
          </button>
          <button
            className="next-arrow"
            onClick={() => step(1)}
            aria-label="Next slide"
          >
            →
          </button>
        </>
      )}
      <div className="caption" aria-live="polite">
        <small>
          {count > 1 && `${active + 1} / ${count} · `}
          {current.title}
        </small>
        <p key={active}>{current.body}</p>
      </div>
    </section>
  );
}
