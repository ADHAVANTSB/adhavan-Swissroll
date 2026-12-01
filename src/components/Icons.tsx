import type { SVGProps } from "react";
import type { ProjectGlyph } from "@/content/site";

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  viewBox: "0 0 24 24",
  "aria-hidden": true,
  focusable: false,
};

export function ArrowRight(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 12h15" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

export function ArrowUpRight(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

export function Close(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

export function Copy(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M15 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h3" />
    </svg>
  );
}

export function Download(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3v12" />
      <path d="m7 10 5 5 5-5" />
      <path d="M4 19h16" />
    </svg>
  );
}

export function Mail(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

export function GitHub(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden focusable="false" {...props}>
      <path d="M12 .6a11.4 11.4 0 0 0-3.6 22.2c.6.1.8-.2.8-.5v-2c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.2-1.7-1.2-1.7-1-.7.1-.7.1-.7 1.1.1 1.7 1.1 1.7 1.1 1 1.7 2.6 1.2 3.2.9.1-.7.4-1.2.7-1.5-2.5-.3-5.2-1.3-5.2-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.5-2.7 5.4-5.2 5.7.4.4.8 1.1.8 2.2v3.3c0 .3.2.6.8.5A11.4 11.4 0 0 0 12 .6Z" />
    </svg>
  );
}

export function LinkedIn(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden focusable="false" {...props}>
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.7h.1c.5-1 1.8-2 3.7-2 4 0 4.7 2.6 4.7 6V21h-4v-5.6c0-1.3 0-3-1.9-3s-2.2 1.5-2.2 3V21h-4V9Z" />
    </svg>
  );
}

export function ProjectGlyphIcon({
  glyph,
  ...props
}: IconProps & { glyph: ProjectGlyph }) {
  const shared = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    viewBox: "0 0 64 64",
    "aria-hidden": true,
    focusable: false,
  };

  if (glyph === "chart") {
    return (
      <svg {...shared} {...props}>
        <path d="M10 54h44" />
        <rect x="15" y="34" width="8" height="20" rx="2" fill="currentColor" opacity=".25" />
        <rect x="28" y="24" width="8" height="30" rx="2" fill="currentColor" opacity=".45" />
        <rect x="41" y="14" width="8" height="40" rx="2" fill="currentColor" />
        <path d="m15 24 11-8 9 4 13-10" />
      </svg>
    );
  }

  if (glyph === "document") {
    return (
      <svg {...shared} {...props}>
        <path d="M17 8h20l10 10v38H17z" />
        <path d="M37 8v10h10" />
        <path d="M24 29h16M24 37h16M24 45h10" />
        <path d="M48 22v-4" />
      </svg>
    );
  }

  if (glyph === "bag") {
    return (
      <svg {...shared} {...props}>
        <path d="M13 22h38l-3 32H16z" />
        <path d="M23 22v-4a9 9 0 0 1 18 0v4" />
        <path d="M25 33h.01M39 33h.01" />
      </svg>
    );
  }

  if (glyph === "pin") {
    return (
      <svg {...shared} {...props}>
        <path d="M32 56S48 40 48 27a16 16 0 1 0-32 0c0 13 16 29 16 29Z" />
        <circle cx="32" cy="27" r="6" />
        <path d="M10 11c4-4 8-6 12-6M54 11c-4-4-8-6-12-6" />
      </svg>
    );
  }

  return (
    <svg {...shared} {...props}>
      <rect x="11" y="15" width="42" height="38" rx="5" />
      <path d="M11 27h42M21 10v9M43 10v9" />
      <path d="M32 47s-8-4.5-8-10a4.2 4.2 0 0 1 8-1 4.2 4.2 0 0 1 8 1c0 5.5-8 10-8 10Z" />
    </svg>
  );
}
