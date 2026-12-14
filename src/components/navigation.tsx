"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";

export function Navigation() {
  const path = usePathname();
  const router = useRouter();
  const arrived = useRef<(() => void) | null>(null);

  useLayoutEffect(() => {
    arrived.current?.();
    arrived.current = null;
  }, [path]);

  useEffect(() => {
    function navigate(event: MouseEvent) {
      if (
        event.defaultPrevented ||
        event.button ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        !document.startViewTransition ||
        matchMedia("(prefers-reduced-motion: reduce)").matches
      )
        return;
      const link = (event.target as Element).closest<HTMLAnchorElement>(
        ".print, .strip a",
      );
      if (!link || link.pathname === location.pathname) return;
      event.preventDefault();
      if (arrived.current) return;
      const gallery = link.classList.contains("print");
      if (gallery) link.style.viewTransitionName = "artwork";
      else document.documentElement.classList.add("switching");
      const transition = document.startViewTransition(
        () =>
          new Promise<void>((resolve) => {
            const timeout = window.setTimeout(resolve, 2400);
            arrived.current = () => {
              clearTimeout(timeout);
              resolve();
            };
            router.push(link.pathname + link.hash);
          }),
      );
      transition.finished.finally(() => {
        arrived.current = null;
        link.style.removeProperty("view-transition-name");
        document.documentElement.classList.remove("switching");
      });
    }
    document.addEventListener("click", navigate);
    return () => document.removeEventListener("click", navigate);
  }, [router]);

  return (
    <header>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <a className="mark" aria-label="Sergio Castellano, home" href="/">
        SC
      </a>
      <nav aria-label="Work">
        <a href="/" aria-current={path === "/" ? "page" : undefined}>
          Gallery
        </a>
        <span>/</span>
        <a
          href="/projects/"
          aria-current={path.startsWith("/projects") ? "page" : undefined}
        >
          Index
        </a>
      </nav>
      <nav aria-label="Profile">
        <a
          href="/about/"
          aria-current={path.startsWith("/about") ? "page" : undefined}
        >
          About
        </a>
        <a className="contact-link" href="/contact/">
          Contact <span aria-hidden="true">↗</span>
        </a>
      </nav>
    </header>
  );
}
