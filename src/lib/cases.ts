import data from "@/data/cases.json";

/** Saved output of the real Threeway code. See tools/make_cases.py. */
export const { cases, policy } = data;
export type Case = (typeof cases)[number];
export type Problem = { code: string; message: string; expected?: string; found?: string; line?: number };

export const problemsOf = (c: Case) => c.problems as Problem[];
export const money = (v: string | number) => Number(v).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
/** The words Threeway's own screen uses. */
export const verdicts: Record<string, string> = { approve: "Ready to pay", review: "Needs a person", block: "Stopped" };
