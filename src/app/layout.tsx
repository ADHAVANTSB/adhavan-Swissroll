import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const jost = localFont({
  src: "./fonts/Jost.woff2",
  weight: "200 700",
  style: "normal",
  display: "swap",
  variable: "--font-jost",
  preload: true,
  fallback: ["Segoe UI", "Helvetica Neue", "Arial", "sans-serif"],
  adjustFontFallback: false,
});

const montserrat = localFont({
  src: "./fonts/Montserrat.woff2",
  weight: "300 600",
  style: "normal",
  display: "swap",
  variable: "--font-montserrat",
  preload: true,
  fallback: ["Segoe UI", "Helvetica Neue", "Arial", "sans-serif"],
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ??
      "https://adhavantsb.github.io/Adhavan-Portfolio-GitHubTemplate/",
  ),
  title: "Adhavan T S B — Full Stack Developer",
  description:
    "Adhavan T S B is a Full Stack Developer in Chennai, building modern web applications with .NET, Angular and Microsoft Azure.",
  applicationName: "Adhavan T S B — Portfolio",
  authors: [{ name: "Adhavan T S B" }],
  creator: "Adhavan T S B",
  keywords: [
    "Adhavan T S B",
    "Full Stack Developer",
    ".NET Developer",
    "Angular Developer",
    "Azure",
    "Chennai",
    "Portfolio",
  ],
  openGraph: {
    title: "Adhavan T S B — Full Stack Developer",
    description:
      "Full Stack Developer in Chennai building modern web applications with .NET, Angular and Microsoft Azure.",
    type: "website",
    locale: "en_IN",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#2D46B9",
  colorScheme: "light",
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${jost.variable} ${montserrat.variable}`}>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
