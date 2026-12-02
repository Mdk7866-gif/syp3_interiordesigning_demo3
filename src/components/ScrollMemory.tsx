"use client";

import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef } from "react";

const positions = new Map<string, number>();

type RestoreWindow = Window & {
  __ffRestore?: number;
  __ffLeavePath?: string;
  __ffLeaveScroll?: number;
};

let restoreNext = false;
let clearCueTimer = 0;

function projectSlug(path: string) {
  if (!path.startsWith("/projects/")) return null;
  const slug = path.slice("/projects/".length).split("/")[0];
  return slug ? decodeURIComponent(slug) : null;
}

function savePosition(path: string, top = window.scrollY) {
  positions.set(path, top);
}

function restoreWindow() {
  return window as RestoreWindow;
}

function scrollInstant(top: number) {
  const html = document.documentElement;
  const previous = html.style.scrollBehavior;
  html.style.scrollBehavior = "auto";
  html.getClientRects();
  window.scrollTo(0, Math.max(0, top));
  html.style.scrollBehavior = previous;
}

function clearReturnCues() {
  document.querySelectorAll("[data-just-viewed]").forEach((node) => {
    node.removeAttribute("data-just-viewed");
  });
}

function markReturn(slug: string, live: HTMLElement | null, scrollToCard: boolean) {
  const apply = () => {
    const nodes = document.querySelectorAll<HTMLElement>(`[data-project="${CSS.escape(slug)}"]`);
    if (nodes.length === 0) return false;

    clearReturnCues();
    const card = document.querySelector<HTMLElement>(`.project-card[data-project="${CSS.escape(slug)}"]`);
    let title = card?.querySelector("h4")?.textContent?.trim() ?? "this project";

    nodes.forEach((node) => {
      const target = node.closest<HTMLElement>(".project-card") ?? node;
      target.setAttribute("data-just-viewed", "true");
      title = target.querySelector("h4")?.textContent?.trim()
        || node.querySelector(".home-art-caption span:last-child")?.textContent?.trim()
        || title;
    });

    if (scrollToCard) {
      const target = card ?? nodes[0];
      const top = window.scrollY + target.getBoundingClientRect().top - 112;
      scrollInstant(top);
    }

    if (live) {
      live.textContent = title
        ? `Back to projects. ${title} is marked where you left off.`
        : "Back to projects, at the project you just opened.";
    }

    window.clearTimeout(clearCueTimer);
    clearCueTimer = window.setTimeout(clearReturnCues, 4500);
    return true;
  };

  if (apply()) return;

  let tries = 0;
  const retry = () => {
    if (apply() || tries > 12) return;
    tries += 1;
    requestAnimationFrame(retry);
  };
  requestAnimationFrame(retry);
}

export default function ScrollMemory() {
  const pathname = usePathname();
  const pathnameRef = useRef(pathname);
  const liveRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }

    function onClickCapture(event: MouseEvent) {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = (event.target as Element | null)?.closest("a[href]");
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || href.startsWith("#")) return;

      savePosition(pathnameRef.current);
      restoreWindow().__ffRestore = 0;
      restoreNext = anchor.hasAttribute("data-restore-scroll");
    }

    function onPopState() {
      savePosition(pathnameRef.current);
      restoreNext = true;
    }

    function onPageHide() {
      savePosition(pathnameRef.current);
    }

    function onPageShow(event: PageTransitionEvent) {
      if (!event.persisted) return;
      const y = positions.get(pathnameRef.current);
      if (y == null) return;
      scrollInstant(y);
    }

    window.addEventListener("click", onClickCapture, true);
    window.addEventListener("popstate", onPopState);
    window.addEventListener("pagehide", onPageHide);
    window.addEventListener("pageshow", onPageShow);

    return () => {
      window.removeEventListener("click", onClickCapture, true);
      window.removeEventListener("popstate", onPopState);
      window.removeEventListener("pagehide", onPageHide);
      window.removeEventListener("pageshow", onPageShow);
    };
  }, []);

  useLayoutEffect(() => {
    const from = pathnameRef.current;
    const to = pathname;

    const flags = restoreWindow();
    if (flags.__ffLeavePath) {
      savePosition(flags.__ffLeavePath, flags.__ffLeaveScroll ?? 0);
      flags.__ffLeavePath = undefined;
    }

    const shouldRestore = from !== to && (restoreNext || flags.__ffRestore === 1);
    if (shouldRestore) {
      const saved = positions.get(to);
      const slug = to === "/" ? projectSlug(from) : null;

      if (saved != null) {
        scrollInstant(saved);
        if (slug) markReturn(slug, liveRef.current, false);
      } else if (slug) {
        markReturn(slug, liveRef.current, true);
      }

      restoreNext = false;
      flags.__ffRestore = 0;
    }

    pathnameRef.current = to;
  }, [pathname]);

  return <p ref={liveRef} className="sr-only" aria-live="polite" />;
}
