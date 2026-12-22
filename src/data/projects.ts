import { profile } from "./profile";

export type Project = {
  id: string;
  name: string;
  kind: string;
  summary: string;
  telemetry: { value: string; label: string }[];
  drawer: { title: string; points: string[] }[];
  tags: string[];
  demo?: string;
  source?: string;
  /** Shown when there is no public code. */
  note?: string;
  visual?: "faults" | "wording";
};

export const projects: Project[] = [
  {
    id: "threeway",
    name: "Threeway",
    kind: "Invoice matching agent",
    summary:
      "Compares a supplier’s invoice with the order and the goods received. It approves only when everything agrees. AI may read the invoice, but it never decides about money.",
    telemetry: [
      { value: "1,580", label: "broken readings tried" },
      { value: "0", label: "approved by the full checks" },
      { value: "192", label: "sample invoices" },
    ],
    visual: "faults",
    drawer: [
      {
        title: "Architecture",
        points: [
          "Reader, printed-value check, matching rules, then a person. The rules decide, not the model.",
          "Every value the reader returns must also be printed on the invoice.",
          "The investigator’s lookup tools take no IDs, so the model cannot open another supplier’s records.",
        ],
      },
      {
        title: "Evals",
        points: [
          "I broke 192 correct readings in up to nine ways each. Matching rules alone approved 66 of the 1,580. The full checks approved 0.",
          "The worst mistake looks helpful: reporting the ordered price instead of the higher one on the invoice.",
          "Not proven: the same test showed me a gap that I then fixed, so the zero is not independent proof. Reading with a live AI model is built but not measured yet.",
        ],
      },
    ],
    tags: ["Python", "FastAPI", "SQLite", "pytest"],
    demo: "#demo",
    source: `${profile.github}/threeway`,
  },
  {
    id: "policy-search",
    name: "Policy Search",
    kind: "RAG with an MCP server",
    summary: "Ask a folder of policy PDFs a question and get the exact document and page. Works as a web app, a command, or a tool for an AI assistant.",
    telemetry: [
      { value: "<1 ms", label: "per search, on a laptop" },
      { value: "80.9%", label: "recall@3" },
      { value: "94", label: "held-out questions" },
    ],
    visual: "wording",
    drawer: [
      {
        title: "Architecture",
        points: [
          "Filters run before ranking, so an outdated policy version can never win.",
          "The model never gives a page number. It gives a quote, and code finds the quote and works out the page.",
          "Four read-only MCP tools, including one that checks a quote word for word.",
        ],
      },
      {
        title: "Evals",
        points: [
          "Splitting by page, size or section made no measurable difference: 77, 75 and 76 of 94 found in the first three results.",
          "Sections need 147 words instead of 720 for the same recall, so the app uses sections.",
          "Not measured yet: search by meaning, and answers written by a model. The 16 policies and the questions are my own.",
        ],
      },
    ],
    tags: ["Python", "BM25", "MCP", "FastAPI"],
    source: `${profile.github}/policy-search`,
  },
  {
    id: "procureai",
    name: "ProcureAI",
    kind: "Purchasing agent for Oracle NetSuite, 2026",
    summary: "A chat agent that takes a purchase from request to purchase order, in place of several NetSuite screens.",
    telemetry: [
      { value: "16", label: "tools" },
      { value: "2", label: "checks before any write" },
    ],
    drawer: [
      {
        title: "How it works",
        points: [
          "Duplicate and budget checks run before anything is written to NetSuite.",
          "Tool errors are retried automatically, and the buyer confirms orders over budget.",
          "Buyers compare vendor quotes and create the purchase order in the same chat. Handed over to sales for customer demos.",
        ],
      },
    ],
    tags: ["Agent Studio", "MCP", "SuiteQL"],
    note: "Built at Jade Global",
  },
  {
    id: "sap",
    name: "SAP purchasing agent",
    kind: "SAP S/4HANA, 2026",
    summary: "Turns a manual weekly process into one connected flow, from purchase requests to checked supplier confirmations.",
    telemetry: [
      { value: "10", label: "main steps tested" },
      { value: "10", label: "failure cases tested" },
    ],
    drawer: [
      {
        title: "How it works",
        points: [
          "Collects requests, asks suppliers for quotes, routes approvals and creates orders in SAP.",
          "Checks supplier confirmations sent as PDFs.",
          "Price rises and order changes above set limits go to a human approver.",
        ],
      },
    ],
    tags: ["Agent Studio", "SAP S/4HANA", "Salesforce"],
    note: "Built at Jade Global",
  },
  {
    id: "vendor",
    name: "Vendor onboarding agents",
    kind: "Oracle NetSuite and Oracle EBS, 2026",
    summary: "A chat agent collects a vendor’s details and documents, checks them, and sends them for human approval before the vendor is accepted.",
    telemetry: [{ value: "2", label: "ERP systems" }],
    drawer: [],
    tags: ["AI agents", "Oracle NetSuite", "Oracle EBS"],
    note: "Built at Jade Global",
  },
  {
    id: "audit",
    name: "Audit document extraction",
    kind: "Document AI, 2026",
    summary: "AI data extraction with processing before and after, and business rules that check the results.",
    telemetry: [{ value: "rules", label: "check every result" }],
    drawer: [],
    tags: ["AI data extraction", "Business rules"],
    note: "Built at Jade Global",
  },
];
