"use client";

import { useEffect, useRef, useState } from "react";

const links = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const nav = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const screen = window.matchMedia("(max-width: 36.99rem)");
    function sync() {
      setCompact(screen.matches);
      setOpen(false);
    }
    sync();
    screen.addEventListener("change", sync);
    return () => screen.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!open) return;
    function dismiss(event: Event) {
      if (!nav.current?.contains(event.target as Node)) setOpen(false);
    }
    function close() {
      setOpen(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    }
    document.addEventListener("keydown", escape);
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    window.addEventListener("popstate", close);
    return () => {
      document.removeEventListener("keydown", escape);
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
      window.removeEventListener("popstate", close);
    };
  }, [open]);

  return (
    <nav
      ref={nav}
      className="portfolio-nav"
      aria-label="Main navigation"
      data-compact={compact || undefined}
      data-open={open || undefined}
    >
      <div className="portfolio-shell portfolio-nav__row">
        <a className="portfolio-nav__mark" href="#home" aria-label="Home" onClick={() => setOpen(false)}>AD.</a>
        {compact && (
          <button
            type="button"
            className="menu-toggle"
            aria-controls="section-links"
            aria-expanded={open}
            ref={toggle}
            onClick={() => setOpen(!open)}
          >
            {open ? "Close" : "Menu"} <span aria-hidden="true" />
          </button>
        )}
        <div id="section-links" data-lenis-prevent={compact ? "" : undefined} className="portfolio-nav__links" aria-hidden={compact && !open}>
          {links.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              tabIndex={compact && !open ? -1 : undefined}
              onClick={() => setOpen(false)}
            >
              <span className="link-window"><span>{label}</span></span>
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
