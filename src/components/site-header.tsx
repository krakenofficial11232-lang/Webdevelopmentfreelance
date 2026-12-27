"use client";

import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import styles from "./site-header.module.css";

const links = [
  ["Services", "/services"],
  ["Our work", "/work"],
  ["Pricing", "/pricing"],
  ["About", "/about"],
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  return (
    <>
      <header className={styles.header}>
        <div className={`wrap ${styles.inner}`}>
          <Link className={styles.brand} href="/">
            <span className={styles.brandText}>WEBnex</span>
          </Link>
          <button
            ref={menuButtonRef}
            className={styles.menuToggle}
            type="button"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            aria-controls="main-navigation"
            onClick={() => setOpen((isOpen) => !isOpen)}
          >
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
          <nav
            id="main-navigation"
            className={styles.navigation}
            aria-label="Main navigation"
            data-open={open}
          >
            {links.map(([label, href]) => (
              <Link
                className={styles.navLink}
                key={href}
                href={href}
                onClick={() => setOpen(false)}
              >
                {label}
              </Link>
            ))}
            <Link
              className={styles.mobileCta}
              href="/request"
              onClick={() => setOpen(false)}
            >
              Request a website <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </nav>
          <Link className={styles.desktopCta} href="/request">
            Request a website <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </header>
    </>
  );
}
