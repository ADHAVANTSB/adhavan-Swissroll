"use client";

import type { RefObject } from "react";
import { useRef, useState } from "react";
import { navigation, profile, socials } from "@/content/site";
import { ArrowUpRight, Close, GitHub, LinkedIn, Mail } from "@/components/Icons";

interface ChromeProps {
  active: number;
  onNavigate: (index: number) => void;
  progressRef: RefObject<HTMLSpanElement | null>;
}

const menuSocials = [
  { label: "GitHub", href: profile.github, Icon: GitHub },
  { label: "LinkedIn", href: profile.linkedin, Icon: LinkedIn },
  { label: "Email", href: `mailto:${profile.email}`, Icon: Mail },
] as const;

export function Chrome({ active, onNavigate, progressRef }: ChromeProps) {
  const menuRef = useRef<HTMLDialogElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  function openMenu() {
    if (!menuRef.current?.open) {
      menuRef.current?.showModal();
      setMenuOpen(true);
    }
  }

  function closeMenu() {
    menuRef.current?.close();
  }

  function navigateTo(index: number) {
    closeMenu();
    onNavigate(index);
  }

  return (
    <>
      <header className={`site-header ${active === 0 ? "on-hero" : ""}`}>
        <a
          className="brand"
          href="#hero"
          onClick={(event) => {
            event.preventDefault();
            onNavigate(0);
          }}
          aria-label="Adhavan T S B — back to start"
        >
          ADHAVAN<span className="brand-dot" aria-hidden="true">.</span>
        </a>

        <nav className="desktop-nav" aria-label="Sections">
          {navigation.slice(1).map((item) => {
            const index = navigation.findIndex((entry) => entry.id === item.id);
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={active === index ? "is-active" : ""}
                aria-current={active === index ? "true" : undefined}
                onClick={(event) => {
                  event.preventDefault();
                  onNavigate(index);
                }}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <button
          type="button"
          className="menu-button"
          onClick={openMenu}
          aria-haspopup="dialog"
          aria-expanded={menuOpen}
        >
          <span>Menu</span>
          <span className="menu-lines" aria-hidden="true">
            <span />
            <span />
          </span>
        </button>
      </header>

      <div className="hud" aria-hidden={false}>
        <div className="hud-current">
          <span>{String(active + 1).padStart(2, "0")}</span>
          <span className="hud-label">{navigation[active].label}</span>
        </div>

        <div className="hud-ticks" role="group" aria-label="Jump to section">
          {navigation.map((item, index) => (
            <button
              key={item.id}
              type="button"
              className={active === index ? "is-active" : ""}
              aria-label={`Go to ${item.label}`}
              aria-current={active === index ? "true" : undefined}
              onClick={() => onNavigate(index)}
            >
              <span />
            </button>
          ))}
        </div>

        <div className="hud-right">
          <span className="hud-hint">Scroll or use arrow keys</span>
          <span className="hud-count">
            {String(active + 1).padStart(2, "0")} / 06
          </span>
        </div>
        <span className="progress-track" aria-hidden="true">
          <span className="progress-fill" ref={progressRef} />
        </span>
      </div>

      <dialog
        ref={menuRef}
        className="menu-dialog"
        aria-label="Site menu"
        onClose={() => setMenuOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeMenu();
        }}
      >
        <div className="menu-inner">
          <div className="menu-top">
            <p className="menu-label">Index</p>
            <button type="button" className="menu-close" onClick={closeMenu}>
              Close <Close />
            </button>
          </div>

          <nav className="menu-nav" aria-label="All sections">
            {navigation.map((item, index) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={active === index ? "is-active" : ""}
                onClick={(event) => {
                  event.preventDefault();
                  navigateTo(index);
                }}
              >
                <span className="menu-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="menu-name">{item.label}</span>
                <ArrowUpRight className="menu-arrow" />
              </a>
            ))}
          </nav>

          <div className="menu-footer">
            <div>
              <p className="menu-foot-label">Get in touch</p>
              <a className="menu-email" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
              <p className="menu-location">{profile.location}</p>
            </div>
            <ul className="menu-socials" aria-label="Social links">
              {menuSocials.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={href.startsWith("http") ? "noreferrer" : undefined}
                  >
                    <Icon />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </dialog>
    </>
  );
}
