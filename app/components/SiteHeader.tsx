"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function SiteHeader() {
  const [dark, setDark] = useState(true);
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const updateName = () => setCompact(window.scrollY > 24);
    updateName();
    window.addEventListener("scroll", updateName, { passive: true });
    return () => window.removeEventListener("scroll", updateName);
  }, []);

  return (
    <header className="site-header">
      <Link href="/" className="site-name" aria-label="Fahri Can Genc home">
        {compact ? "FCG" : "Fahri Can Genc"}
      </Link>

      <nav aria-label="Main navigation">
        <Link href="/#work">Work</Link>
        <Link href="/#about">About</Link>
        <Link href="/#contact">Contact</Link>
        <button type="button" aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            onClick={() => {
              document.documentElement.classList.toggle("dark", !dark);
              setDark(!dark);
            }}>{dark ? null : "☾"}</button>
      </nav>
    </header>
  );
}
