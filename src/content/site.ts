export const profile = {
  name: "Adhavan T S B",
  displayName: "ADHAVAN",
  suffix: "T S B",
  role: "Full Stack Developer",
  focus: ".NET + Angular",
  location: "Chennai, India",
  email: "adhavan955@gmail.com",
  github: "https://github.com/ADHAVANTSB",
  linkedin: "https://www.linkedin.com/in/adhavan-tsb/",
  resume: "Adhavan_TSB_Resume.pdf",
  availability: "Open to conversations",
  intro:
    "I build modern web applications with .NET, Angular and Microsoft Azure — scalable systems with interfaces that feel simple to use.",
} as const;

export const navigation = [
  { id: "hero", label: "Start" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "connect", label: "Contact" },
] as const;

export type SectionId = (typeof navigation)[number]["id"];

export const about = {
  paragraphs: [
    "I'm Adhavan, a Full Stack Developer based in Chennai. I build end-to-end web applications with .NET, Angular and Microsoft Azure — from secure APIs and data models to interfaces that feel simple to use.",
    "I graduated in Computer Science from Velammal Institute of Technology in 2024 and currently build healthcare products at TechStar Group. Outside work, I've volunteered with Bhumi Chennai since 2020, coordinating community initiatives across the city.",
  ],
  facts: [
    { label: "Now", value: "Software Engineer at TechStar Group" },
    { label: "Education", value: "B.E. CSE · 2024" },
    { label: "Community", value: "Bhumi Chennai · since 2020" },
  ],
} as const;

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
    title: "Data & cloud",
    items: [
      "SQL Server",
      "Entity Framework",
      "Microsoft Azure",
      "Azure Functions",
      "Azure Blob Storage",
      "Azure DevOps",
    ],
  },
  {
    title: "Also working with",
    items: ["Python", "FastAPI", "Power BI", "Data engineering"],
  },
] as const;

export type ProjectGlyph = "calendar" | "chart" | "document" | "bag" | "pin";

export interface Project {
  id: string;
  number: string;
  title: string;
  category: string;
  summary: string;
  overview: string;
  contributions: ReadonlyArray<string>;
  stack: ReadonlyArray<string>;
  glyph: ProjectGlyph;
  active?: boolean;
}

export const projects: ReadonlyArray<Project> = [
  {
    id: "dial-care",
    number: "01",
    title: "Dial Care",
    category: "Healthcare appointment & patient booking",
    summary:
      "A healthcare platform spanning secure APIs, patient data and a responsive Angular interface.",
    overview:
      "Dial Care is a healthcare appointment and patient booking platform. I work across the API and the Angular interface, connecting secure backend services with the screens people use to manage appointments and patient information.",
    contributions: [
      "Develop backend services with C# and ASP.NET Core Web API for appointment booking and patient management.",
      "Build responsive Angular interfaces with TypeScript and Angular Material.",
      "Work with SQL Server and Entity Framework for data access.",
      "Implement JWT authentication and integrate Azure Functions and Blob Storage.",
      "Test APIs with Postman and work with QA and business teams on enhancements.",
    ],
    stack: [
      "C#",
      "ASP.NET Core Web API",
      "Angular",
      "TypeScript",
      "SQL Server",
      "Entity Framework",
      "JWT",
      "Azure",
    ],
    glyph: "calendar",
  },
  {
    id: "power-bi",
    number: "02",
    title: "Power BI Reporting Dashboard",
    category: "Data & reporting · Active project",
    summary:
      "Interactive reporting that turns business data into clear, usable views.",
    overview:
      "An active reporting project focused on building Power BI views that make business data easier to read, explore and act on.",
    contributions: [
      "Build interactive reports and dashboards in Power BI.",
      "Shape data into views that support day-to-day reporting.",
    ],
    stack: ["Power BI", "SQL Server", "Data modelling"],
    glyph: "chart",
    active: true,
  },
  {
    id: "document-extraction",
    number: "03",
    title: "Document Extraction API",
    category: "Intelligent document processing",
    summary:
      "An API that pulls structured information from documents using Azure AI.",
    overview:
      "Built during my time as a GenAI trainee, this API extracts structured information from documents with Python, FastAPI and Azure Form Recognizer / Document Intelligence.",
    contributions: [
      "Built a document extraction API with Python and FastAPI.",
      "Integrated Azure Form Recognizer to read and return document data.",
      "Worked with Azure AI services on a practical document-processing workflow.",
    ],
    stack: [
      "Python",
      "FastAPI",
      "Azure Document Intelligence",
      "Azure Form Recognizer",
    ],
    glyph: "document",
  },
  {
    id: "ecommerce",
    number: "04",
    title: "E-Commerce Website",
    category: "Full-stack web application",
    summary:
      "A full-stack storefront built around REST APIs and database operations.",
    overview:
      "A full-stack e-commerce website built around REST API integration and database operations, covering both the application logic and the interface.",
    contributions: [
      "Developed the application end to end.",
      "Integrated REST APIs and worked with database operations.",
      "Built the front-end experience around a full-stack workflow.",
    ],
    stack: ["Full-stack development", "REST APIs", "Database operations"],
    glyph: "bag",
  },
  {
    id: "iot-tracker",
    number: "05",
    title: "IoT Child Tracker",
    category: "IoT & child safety",
    summary:
      "A location-tracking system with a web dashboard for monitoring.",
    overview:
      "An IoT-based child tracking system that combines sensor-based location tracking with a web dashboard for monitoring.",
    contributions: [
      "Worked with IoT sensors and location tracking.",
      "Built the web dashboard used to monitor the device.",
    ],
    stack: ["IoT sensors", "Location tracking", "Web dashboard"],
    glyph: "pin",
  },
];

export const experience = [
  {
    role: "Software Engineer",
    company: "TechStar Group",
    period: "Dec 2024 — Present",
    location: "Chennai",
    detail: "Dial Care · ADF to Microsoft Fabric",
    summary:
      "Building healthcare products with .NET, Angular and Azure — from secure APIs and data access to responsive interfaces.",
  },
  {
    role: "GenAI Trainee",
    company: "PALGenie Technologies",
    period: "May — Nov 2024",
    location: "Chennai",
    detail: "Document Extraction API · Dashboard authentication",
    summary:
      "Built a document extraction API with Python, FastAPI and Azure Form Recognizer, and a .NET 8 authentication API.",
  },
  {
    role: "Web Development Intern",
    company: "Sirus Technology",
    period: "Internship",
    location: "Chennai",
    detail: "Front-end implementation",
    summary:
      "Worked on web development fundamentals and front-end implementation as part of the internship programme.",
  },
] as const;

export const community = {
  org: "Bhumi Chennai",
  role: "Zonal President",
  period: "2020 — Present",
  intro:
    "Volunteering since 2020, moving through coordinator and city-lead roles into zonal leadership.",
  stats: [
    { value: "900+", label: "participants at Ignite Fest 2024" },
    { value: "450+", label: "people fed at Daan Utsav" },
    { value: "25+", label: "shelter and community homes reached" },
  ],
  highlights: [
    "Lead volunteer teams and coordinate education and community initiatives across Chennai.",
    "Moved through Volunteer, Coordinator, City Lead — Volunteer Management and CST Overall HR before becoming Zonal President.",
  ],
} as const;

export const education = {
  degree: "B.E. Computer Science & Engineering",
  institution: "Velammal Institute of Technology, Anna University",
  period: "2020 — 2024",
  grade: "CGPA 8.88",
} as const;

export const connect = {
  headline: "Have something in mind?",
  blurb:
    "Have a role, a project or an idea worth discussing? My inbox is open.",
  formNote:
    "This opens your email app with the message ready to send. No data is stored on this site.",
} as const;

export const socials = [
  { label: "GitHub", href: profile.github },
  { label: "LinkedIn", href: profile.linkedin },
  { label: "Email", href: `mailto:${profile.email}` },
] as const;
