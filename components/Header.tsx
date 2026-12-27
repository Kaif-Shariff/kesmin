"use client";

import { useState } from "react";
import { navLinks, site } from "@/lib/site";
import styles from "./Header.module.css";

export default function Header() {
  const [pill, setPill] = useState({ left: 0, width: 0, visible: false });
  const [open, setOpen] = useState(false);

  // The highlight pill slides to whichever link is hovered or focused.
  const movePill = (el: HTMLElement) =>
    setPill({ left: el.offsetLeft, width: el.offsetWidth, visible: true });
  const hidePill = () => setPill((p) => ({ ...p, visible: false }));

  return (
    <header className={styles.header}>
      <a href="/" className={styles.logo} aria-label={`${site.name} home`}>
        <img src="/logo.svg" alt="" width={52} height={60} />
      </a>

      <nav
        id="primary-nav"
        aria-label="Primary"
        className={`${styles.nav} ${open ? styles.open : ""}`}
        onMouseLeave={hidePill}
        onBlur={hidePill}
      >
        <span
          aria-hidden
          className={styles.pill}
          style={{ transform: `translateX(${pill.left}px)`, width: pill.width, opacity: pill.visible ? 1 : 0 }}
        />
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className={styles.link}
            onMouseEnter={(e) => movePill(e.currentTarget)}
            onFocus={(e) => movePill(e.currentTarget)}
            onClick={() => setOpen(false)}
          >
            <span className={styles.roll} data-text={link.label}>
              <span>{link.label}</span>
            </span>
          </a>
        ))}
      </nav>

      <div className={styles.actions}>
        <a href="/#contact" className={styles.contact}>
          <span>Contact</span>
        </a>
        <button
          type="button"
          className={styles.burger}
          aria-label="Menu"
          aria-expanded={open}
          aria-controls="primary-nav"
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
