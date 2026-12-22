export const profile = {
  name: "Vishal Sonwane",
  role: "AI Engineer",
  // Streamed word by word in the opening.
  tagline:
    "I build AI agents that carry out real purchasing, invoice and vendor work in SAP and Oracle NetSuite, and stop when a person should decide.",
  // Shown next to the green light. Change or empty this text when it is no longer true.
  status: "ONLINE // OPEN TO AI ENGINEERING ROLES",
  email: "vishal.sonwane2511@gmail.com",
  linkedin: "https://www.linkedin.com/in/vishal-sonwane-309a42251",
  github: "https://github.com/sigma-x-vs",
  // Public copy: no phone number. Replace the file in public/ to update it.
  resume: "/Vishal_Sonwane_AI_Engineer_Resume.pdf",
  site: "https://sigma-x-vs.github.io",
};

// The card in the opening shows exactly this object, and its button copies it.
export const whoami = {
  name: profile.name,
  role: profile.role,
  location: "Pune, India",
  experience: "4+ years in enterprise software",
  focus: ["AI agents", "LLM applications", "RAG", "MCP tool calling", "Human-in-the-loop"],
  stack: ["Python", "FastAPI", "Node.js", "Next.js", "Qdrant", "Azure"],
  works_inside: ["SAP S/4HANA", "Oracle NetSuite", "Oracle EBS"],
};

export const sections = [
  { id: "about", number: "01", label: "about" },
  { id: "pipeline", number: "02", label: "pipeline" },
  { id: "projects", number: "03", label: "projects" },
  { id: "experience", number: "04", label: "experience" },
  { id: "stack", number: "05", label: "stack" },
];

export type Metric = { from: number; to: number; prefix?: string; suffix?: string; label: string };

// Every figure is from the resume.
export const metrics: Metric[] = [
  { from: 3, to: 5, prefix: "3-", suffix: "x", label: "faster, for 26 workflow steps moved to direct MCP tool calls" },
  { from: 0, to: 60, prefix: "~", suffix: "%", label: "less memory in a Node.js service, from 260 MB to 100 MB" },
  { from: 0, to: 100000, suffix: "+", label: "records scanned per query, replaced by fast index lookups" },
  { from: 0, to: 16, suffix: " tools", label: "in ProcureAI, from purchase request to purchase order" },
];
