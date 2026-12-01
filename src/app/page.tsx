import type { Metadata } from "next";
import { Portfolio } from "@/components/Portfolio";
import { profile } from "@/content/site";

export const metadata: Metadata = {
  alternates: {
    canonical:
      process.env.NEXT_PUBLIC_SITE_URL ??
      "https://adhavantsb.github.io/Adhavan-Portfolio-GitHubTemplate/",
  },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  email: `mailto:${profile.email}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Chennai",
    addressRegion: "Tamil Nadu",
    addressCountry: "IN",
  },
  sameAs: [profile.github, profile.linkedin],
  worksFor: {
    "@type": "Organization",
    name: "TechStar Group",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Velammal Institute of Technology",
  },
  knowsAbout: [
    "C#",
    "ASP.NET Core",
    ".NET 8",
    "Angular",
    "TypeScript",
    "Microsoft Azure",
    "SQL Server",
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <Portfolio />
    </>
  );
}
