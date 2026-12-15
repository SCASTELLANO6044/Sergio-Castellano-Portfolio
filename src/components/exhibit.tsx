"use client";

import { gsap } from "gsap";
import Image from "next/image";
import { type MouseEvent, useEffect, useLayoutEffect, useState } from "react";
import { preconnect } from "react-dom";
import type { Slide } from "@/lib/portfolio";

function position(offset: number, count: number) {
  if (offset === 0) return "center";
  if (offset === 1) return "next";
  if (offset === count - 1) return "previous";
  return offset < count / 2 ? "after" : "before";
}

function openProject(event: MouseEvent<HTMLAnchorElement>) {
  const link = event.currentTarget;
  const image = link.querySelector("img");
  if (
    !image?.naturalWidth ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey ||
    matchMedia("(prefers-reduced-motion: reduce)").matches
  ) return;

  event.preventDefault();
  if (document.querySelector(".site-zoom")) return;

  const { href, origin } = link;
  preconnect(origin);
  const { x, y, width } = image.getBoundingClientRect();
  const ratio = image.naturalWidth / image.naturalHeight;
  const fullWidth = Math.max(innerWidth, innerHeight * ratio);
  const fullHeight = fullWidth / ratio;
  const overlay = document.createElement("div");
  const preview = image.cloneNode() as HTMLImageElement;
  overlay.className = "site-zoom";
  overlay.setAttribute("aria-hidden", "true");
  overlay.append(preview);
  document.body.append(overlay);

  gsap.set(preview, {
    width: fullWidth,
    height: fullHeight,
    transformOrigin: "top left",
    x,
    y,
    scale: width / fullWidth,
    autoRound: false,
  });
  const zoom = gsap.timeline({ onComplete: () => location.assign(href) });
  zoom.to(overlay, { backgroundColor: "#000", duration: 0.5 });
  zoom.to(
    preview,
    {
      x: (innerWidth - fullWidth) / 2,
      y: (innerHeight - fullHeight) / 2,
      scale: 1,
      duration: 0.85,
      ease: "power3.inOut",
    },
    0,
  );

  window.addEventListener(
    "pagehide",
    () => {
      zoom.kill();
      overlay.remove();
    },
    { once: true },
  );
}

export function Exhibit({
  slides,
  name,
  repository,
}: {
  slides: Slide[];
  name: string;
  repository?: string;
}) {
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
        {slides.map(({ image, title, alt, website }, i) => {
          const side = position((i - active + count) % count, count);
          const advance = () => step(side === "previous" ? -1 : 1);
          const content = image ? (
            <Image
              src={image}
              width={website ? 1902 : 1200}
              height={website ? 951 : 750}
              alt={alt ?? title}
              loading="eager"
            />
          ) : (
            <span className="placard">{title}</span>
          );
          const href = website ?? repository;
          if (image && href) {
            const centered = side === "center";
            return (
              <a
                key={i}
                className={`slide ${side}`}
                href={centered ? href : undefined}
                aria-label={website ? `Visit ${name}` : `View ${name} on GitHub`}
                aria-hidden={!centered}
                onClick={centered ? openProject : advance}
              >
                {content}
              </a>
            );
          }
          return (
            <button
              key={i}
              className={`slide ${side}`}
              tabIndex={-1}
              disabled={count === 1}
              aria-hidden={i !== active}
              onClick={advance}
            >
              {content}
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
