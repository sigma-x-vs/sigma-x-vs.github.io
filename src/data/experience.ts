export const job = {
  when: "May 2022 to present",
  title: "Senior Associate Consultant",
  place: "Jade Global Soft Pvt. Ltd., Pune",
};

/** The two products of the job. Text between ** is shown bold. */
export const products = [
  {
    title: "Kanverse Agent Studio",
    about: "AI agent platform with 60+ workflow steps, RAG, MCP servers and chat in Teams, Slack and WhatsApp.",
    points: [
      "Designed a direct tool-calling mode for MCP that sends exact values to business systems without the LLM changing them. Moved **26 workflow steps** to it, and they run **3-5x faster**.",
      "Built the AI usage and billing system: token tracking, limit checks before each request, and cost by customer and model.",
      "Replaced LLM calls scattered across **13 types of workflow step**, plus chat and search, with shared services that log time, tokens and errors.",
    ],
    more: [
      "Redesigned RAG document search with page-based, semantic and recursive chunking chosen per upload, and exact metadata filters in Qdrant.",
      "Built conversation management, cloud storage, usage limits and a cost dashboard for Build with AI, where users create a working agent by describing it in chat.",
      "Built full stack features across Next.js screens, Node.js APIs, the workflow engine and the Python agent service.",
      "Deployed AI and web services with Docker and Nginx on Azure Linux servers, including reverse proxy, HTTPS and health checks.",
    ],
  },
  {
    title: "Kanverse IDP",
    about: "Platform that reads and processes invoices, orders and other business documents.",
    points: [
      "Cut a Node.js service’s memory use by **about 60%**, from **260 MB to 100 MB**, by loading only the libraries each process needs.",
      "Replaced MongoDB queries that scanned **100,000+ records** with fast index lookups.",
      "Built LLM-based document checks that let business users write validation rules in plain English.",
    ],
    more: [
      "Integrated Oracle EBS and Oracle Fusion for invoice processing, with two-way and three-way matching against orders and receipts.",
      "Integrated Salesforce for quotes and opportunities, and worked closely on procure-to-pay in Oracle NetSuite.",
      "Built automatic document import from Google Drive that skips duplicates and continues after an error.",
      "Mentor junior developers, review code and work with product managers on customer requirements.",
    ],
  },
];

export const education = [
  { when: "2020 to 2022", title: "Master of Computer Applications (MCA)", place: "Dr. D. Y. Patil School of MCA, Pune", grade: "CGPA 8.45/10" },
  { when: "2017 to 2020", title: "Bachelor of Computer Applications (BCA)", place: "Maharashtra Institute of Information Technology", grade: "CGPA 7.40/10" },
];

export const awards = [
  { name: "Jade Apex Annual Award", when: "FY2026" },
  { name: "Jade Steadfast Award", when: "Q4 FY2026" },
  { name: "Most Valuable Player", when: "November 2023" },
];
