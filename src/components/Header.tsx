"use client";

import { useEffect, useState } from "react";

const LINKS = [
  ["Services", "#services"],
  ["How it works", "#process"],
  ["Hours", "#hours"],
  ["Team", "#team"],
  ["FAQ", "#faq"],
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`hdr${scrolled ? " hdr-scrolled" : ""}`}>
      <div className="hdr-inner">
        <a href="#top" className="hdr-logo" aria-label="Stefto Global, back to top">
          <img src="/images/stefto-logo.png" alt="" width={40} height={40} />
          <span>
            Stefto <em>Global</em>
          </span>
        </a>
        <nav className={`hdr-nav${open ? " hdr-nav-open" : ""}`} aria-label="Main">
          {LINKS.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          <a href="#contact" className="btn btn-dark hdr-cta" onClick={() => setOpen(false)}>
            Book a call
          </a>
        </nav>
        <button type="button" className="hdr-burger" aria-expanded={open} aria-label="Menu" onClick={() => setOpen((o) => !o)}>
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
