"use client";

import type { FormEvent } from "react";
import { useEffect, useRef, useState } from "react";
import { connect, profile, socials } from "@/content/site";
import { ConnectArt } from "@/components/Art";
import { Copy, GitHub, LinkedIn, Mail } from "@/components/Icons";
import { SectionHeading } from "@/components/SectionHeading";

const socialIcons = {
  GitHub,
  LinkedIn,
  Email: Mail,
} as const;

export function Connect({
  onNavigate,
  isActive,
}: {
  onNavigate: (index: number) => void;
  isActive: boolean;
}) {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState("");
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimer.current) clearTimeout(copyTimer.current);
    };
  }, []);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      if (copyTimer.current) clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopied(false), 2200);
    } catch {
      setStatus(`Copy failed. You can select ${profile.email} to copy it.`);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    if (!name || !email || !message) return;

    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`);
    setStatus(
      `Opening your email app. If nothing happens, email me directly at ${profile.email}.`,
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  }

  return (
    <section
      id="connect"
      className={`panel connect ${isActive ? "is-active" : ""}`}
      aria-labelledby="connect-title"
    >
      <div className="connect-orb" aria-hidden="true" />
      <ConnectArt className="connect-art" />

      <SectionHeading
        index="06"
        eyebrow="Start a conversation"
        title="Let's connect"
        id="connect-title"
        aside={
          <p className="availability">
            <span aria-hidden="true" />
            {profile.availability}
          </p>
        }
      />

      <div className="connect-body">
        <div className="connect-main reveal">
          <p className="connect-blurb">{connect.blurb}</p>

          <div className="email-row">
            <a className="email-link" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <button
              type="button"
              className="copy-button"
              onClick={copyEmail}
              aria-label="Copy email address"
            >
              <Copy />
              <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
            </button>
          </div>

          <ul className="social-list" aria-label="Social links">
            {socials.map((social) => {
              const Icon = socialIcons[social.label as keyof typeof socialIcons];
              const external = social.href.startsWith("http");
              return (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noreferrer" : undefined}
                  >
                    <Icon />
                    {social.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <form className="contact-form" onSubmit={handleSubmit}>
            <p className="form-title">Send a note</p>
            <div className="form-row">
              <label className="field">
                <span>Name</span>
                <input
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your name"
                  required
                  maxLength={80}
                />
              </label>
              <label className="field">
                <span>Email</span>
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  required
                  maxLength={120}
                />
              </label>
            </div>
            <label className="field field-message">
              <span>Message</span>
              <textarea
                name="message"
                rows={3}
                placeholder="Tell me a little about what you have in mind."
                required
                maxLength={2000}
              />
            </label>
            <div className="form-actions">
              <button type="submit" className="submit-button">
                Open email draft
              </button>
              <p className="form-note" id="form-note">
                {connect.formNote}
              </p>
            </div>
            <p className="form-status" id="form-status" role="status">
              {status}
            </p>
          </form>
        </div>
      </div>

      <footer className="connect-footer">
        <p>© 2026 Adhavan T S B · Chennai, India</p>
        <p className="footer-credit">Designed &amp; built from scratch</p>
        <button type="button" className="back-to-top" onClick={() => onNavigate(0)}>
          Back to start <span aria-hidden="true">↑</span>
        </button>
      </footer>
    </section>
  );
}
