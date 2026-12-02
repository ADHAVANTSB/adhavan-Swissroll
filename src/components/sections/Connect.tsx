"use client";

import { useState, type FormEvent } from "react";
import { profile, socials } from "@/content/site";
import { Icon } from "@/components/Icons";
import { ConnectArt } from "@/components/art/ConnectArt";

export function Connect() {
  const [status, setStatus] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const message = String(data.get("message") ?? "");
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nEmail: ${email}`);
    setStatus("Opening your email app…");
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  }

  return (
    <section
      className="connect panel"
      id="connect"
      aria-labelledby="connect-title"
    >
      <h1 id="connect-title">
        Connect <Icon name="link" />
      </h1>
      <ul aria-label="Social links">
        {socials.map((social) => (
          <li key={social.label}>
            <a
              href={social.href}
              target={social.href.startsWith("http") ? "_blank" : undefined}
              rel={social.href.startsWith("http") ? "noreferrer" : undefined}
              aria-label={social.label}
            >
              <Icon name={social.icon} />
            </a>
          </li>
        ))}
      </ul>
      <h2>Contact Me</h2>
      <form className="form" onSubmit={handleSubmit}>
        <label htmlFor="name">Name</label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          maxLength={80}
          required
        />
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          maxLength={120}
          required
        />
        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          name="message"
          rows={1}
          maxLength={2000}
          required
        />
        <button type="submit">Send</button>
        <p className="form-status" role="status">
          {status}
        </p>
      </form>
      <div className="img-social" aria-hidden="true">
        <ConnectArt />
      </div>
    </section>
  );
}
