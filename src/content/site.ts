export const profile = {
  name: "Adhavan T S B",
  role: "Full Stack Developer",
  location: "Chennai, India",
  email: "adhavan955@gmail.com",
  github: "https://github.com/ADHAVANTSB",
  linkedin: "https://www.linkedin.com/in/adhavan-tsb/",
} as const;

export const navigation = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "connect", label: "Connect" },
] as const;

export const about =
  "I'm Adhavan, a Full Stack Developer based in Chennai, India. I build modern web applications with .NET, Angular and Microsoft Azure, and I enjoy turning complex requirements into interfaces that feel simple to use.";

export const skillGroups = [
  {
    title: "Backend",
    items: ["C#", "ASP.NET Core Web API", ".NET 8", "Microservices"],
  },
  {
    title: "Frontend",
    items: [
      "Angular",
      "TypeScript",
      "JavaScript",
      "HTML & CSS",
      "Angular Material",
    ],
  },
  {
    title: "Database",
    items: ["Microsoft SQL Server", "Entity Framework"],
  },
  {
    title: "Cloud",
    items: [
      "Microsoft Azure",
      "Azure Functions",
      "Azure Blob Storage",
      "Azure DevOps",
    ],
  },
  {
    title: "Other technologies",
    items: ["Python", "FastAPI", "Power BI", "Data engineering"],
  },
] as const;

export interface Project {
  title: string;
  summary: string;
  stack: ReadonlyArray<string>;
}

export const projects: ReadonlyArray<Project> = [
  {
    title: "Dial Care",
    summary:
      "A healthcare appointment and patient booking application. I work across the .NET APIs, patient data and the Angular interface.",
    stack: ["C#", "ASP.NET Core", "Angular", "SQL Server", "Azure"],
  },
  {
    title: "Power BI Reporting Dashboard",
    summary:
      "An active reporting project focused on turning business data into clear, interactive views that support everyday decisions.",
    stack: ["Power BI", "SQL Server", "Data modelling"],
  },
  {
    title: "Document Extraction API",
    summary:
      "An API that reads structured information from documents using Python, FastAPI and Azure Document Intelligence.",
    stack: ["Python", "FastAPI", "Azure AI"],
  },
  {
    title: "E-Commerce Website",
    summary:
      "A full-stack storefront built around REST APIs, database operations and a straightforward shopping experience.",
    stack: ["Full-stack", "REST APIs", "Database"],
  },
];

export const experience = [
  {
    role: "Software Engineer",
    company: "TechStar Group",
    period: "Dec 2024 — Present",
    summary:
      "Building healthcare products with .NET, Angular and Microsoft Azure, from secure APIs and data access to responsive interfaces.",
  },
  {
    role: "Zonal President",
    company: "Bhumi Chennai",
    period: "2020 — Present",
    summary:
      "Leading volunteer teams and coordinating education and community initiatives across Chennai, after moving through coordinator and city-lead roles.",
  },
] as const;

export const socials = [
  {
    label: "GitHub",
    href: profile.github,
    icon: "github",
  },
  {
    label: "LinkedIn",
    href: profile.linkedin,
    icon: "linkedin",
  },
  {
    label: "Email",
    href: `mailto:${profile.email}`,
    icon: "email",
  },
] as const;
