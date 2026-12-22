export type Stage = {
  id: string;
  label: string;
  hint: string;
  summary: string;
  tools: string[];
  patterns: string[];
  proof: { value: string; label: string; source: string };
};

export const stages: Stage[] = [
  {
    id: "query",
    label: "Query",
    hint: "chat, PDF, Word",
    summary: "Work starts as plain language or a document, wherever the employee already is.",
    tools: ["Microsoft Teams", "Slack", "WhatsApp", "FastAPI", "Node.js"],
    patterns: [
      "Employees ask in plain language or upload a PDF or Word file",
      "Usage limits are checked before each request",
      "Tokens and cost are tracked by customer and model",
    ],
    proof: { value: "60+", label: "workflow steps on the agent platform I work on", source: "Kanverse Agent Studio" },
  },
  {
    id: "rag",
    label: "Hybrid RAG",
    hint: "chunk, filter, rank",
    summary: "Search only what applies to this request, then rank it. Filters come first, so a wrong document cannot win.",
    tools: ["Qdrant", "LlamaIndex", "BM25", "Python"],
    patterns: [
      "Page-based, semantic and recursive chunking, chosen per upload",
      "Exact metadata filters return only the chosen documents",
      "Keyword ranking, with optional ranking by meaning joined to it (that part is not measured yet)",
    ],
    proof: { value: "76 / 94", label: "held-out questions whose passage is in the first 3 results, by keyword search", source: "Policy Search" },
  },
  {
    id: "agent",
    label: "Agent Orchestration",
    hint: "tools over MCP",
    summary: "The model picks the tool. Exact values go straight to the business system, so the model cannot change them.",
    tools: ["MCP", "OpenAI Agents SDK", "LangChain", "Azure OpenAI", "SuiteQL"],
    patterns: [
      "Direct tool-calling mode for MCP, used by 26 workflow steps",
      "Automatic retries on tool errors",
      "Shared LLM services in Python and Node.js instead of scattered calls",
    ],
    proof: { value: "3-5x", label: "faster steps after removing an unneeded LLM call", source: "Kanverse Agent Studio" },
  },
  {
    id: "guardrails",
    label: "Guardrails & Evals",
    hint: "rules, then a person",
    summary: "Fixed rules check the result, and anything doubtful goes to a person. Then I break it on purpose and count what gets through.",
    tools: ["Human approval", "Rule checks", "LLM request logs", "pytest"],
    patterns: [
      "Duplicate and budget checks before anything is written to NetSuite",
      "Price rises and changes above set limits go to a human approver",
      "Each LLM request logs its time, tokens and errors",
    ],
    proof: { value: "0 / 1,580", label: "deliberately broken invoice readings approved by the full checks", source: "Threeway" },
  },
  {
    id: "ui",
    label: "Chat UI",
    hint: "answer, or approval",
    summary: "The result comes back where people work: a chat reply, a finished order, or a screen that asks for a decision.",
    tools: ["Next.js", "React", "Vue.js", "Microsoft Teams"],
    patterns: [
      "Buyers compare quotes and create the order in the same chat",
      "Build with AI: people describe an agent in chat and get a working one",
      "A cost dashboard shows what the agents use",
    ],
    proof: { value: "1 chat", label: "in place of several NetSuite screens", source: "ProcureAI" },
  },
];
