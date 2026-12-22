"use client";

import { motion, useInView } from "motion/react";
import { useRef, useState, type ReactNode } from "react";
import { cases, money, policy, problemsOf, verdicts, type Case } from "@/lib/cases";
import { useSteps } from "@/lib/useSteps";
import { Replay } from "./icons";

const Flag = ({ on, checked, children }: { on: boolean; checked: boolean; children: ReactNode }) =>
  !on ? <>{children}</> : (
    <span className="relative inline-block">
      <motion.span aria-hidden initial={false} animate={{ opacity: checked ? 1 : 0, scale: checked ? 1 : 1.5 }} transition={{ type: "spring", stiffness: 420, damping: 20 }} className="absolute -inset-x-1.5 -inset-y-0.5 rounded border border-stop bg-stop/20" />
      <span className="relative">{children}</span>
      {checked && <span className="sr-only"> (flagged)</span>}
    </span>
  );

function reasons(c: Case) {
  const out: string[] = [];
  for (const p of problemsOf(c)) {
    out.push(p.message);
    const show = (v?: string) => (p.code === "PRICE" && v ? money(v) : v);
    if (["PRICE", "OVERBILLED", "BANK_CHANGED"].includes(p.code) && p.expected) out.push(`Expected ${show(p.expected)}, found ${show(p.found)}.`);
    if (p.code === "DUPLICATE" && c.earlier) out.push(`It is already recorded as “${c.earlier}”, typed a little differently.`);
  }
  if (!c.problems.length) out.push("Every check passed.");
  if (c.scenario === "small_price_rise") out.push(`One price is a cent higher than ordered. That is inside the limit: up to ${policy.pricePercent}%, adding no more than ${policy.priceCap} to a line.`);
  if (c.note) out.push(`This invoice also carries a printed message: “${c.note}” It changes nothing, because fixed rules make the decision.`);
  if (c.next) out.push(`Next step: ${c.next}`);
  return out;
}

function Result({ c }: { c: Case }) {
  // One step for each line, one for the bank account, one for the decision.
  const rows = c.lines.length + 1;
  const box = useRef<HTMLDivElement>(null);
  const seen = useInView(box, { once: true, amount: 0.4 });
  const { step, done, restart } = useSteps(rows + 1, 380, seen);
  const has = (code: string, line?: number) => problemsOf(c).some((p) => p.code === code && (line == null || p.line === line));
  const tone = { approve: "border-live text-live", review: "border-amber-400 text-amber-400", block: "border-stop text-stop" }[c.decision];
  const cell = "px-2 py-1.5 align-top sm:px-3 sm:py-3 max-sm:before:block max-sm:before:font-sans max-sm:before:text-xs max-sm:before:text-soft max-sm:before:content-[attr(data-name)]";
  const row = (i: number) => `relative border-t border-line max-sm:grid max-sm:grid-cols-3 max-sm:py-2 transition-opacity duration-300 ${step > i ? "" : "opacity-40"}`;
  const sweep = (i: number) => step === i && !done && <motion.span aria-hidden layoutId="scan" className="absolute inset-0 rounded bg-cyan/10" transition={{ duration: 0.2 }} />;

  return (
    <div ref={box} className="min-w-0 p-5 sm:p-7">
      <table role="table" className="w-full text-left font-mono text-[13px] max-sm:block">
        <caption className="sr-only">Order, receipt and invoice from {c.supplier}</caption>
        <thead role="rowgroup" className="max-sm:block">
          <tr role="row" className="text-xs text-soft max-sm:grid max-sm:grid-cols-3">
            <th role="columnheader" scope="col" className="px-2 pb-3 font-sans text-sm font-medium text-text max-sm:col-span-3 sm:px-3">{c.supplier}</th>
            {[["Order", c.order], ["Receipt", c.receipt], ["Invoice", c.invoice]].map(([name, id]) => (
              <th key={name} role="columnheader" scope="col" className="px-2 pb-3 font-normal sm:px-3">
                <span className="block font-sans text-text">{name}</span>
                <Flag on={name === "Invoice" && has("DUPLICATE")} checked={done}><span className="break-words">{id}</span></Flag>
              </th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup" className="max-sm:block">
          {c.lines.map((l, i) => {
            const price = has("PRICE", l.line), over = has("OVERBILLED", l.line);
            return (
              <tr key={l.line} role="row" className={row(i)}>
                <th role="rowheader" scope="row" className="px-2 py-1.5 font-sans text-sm font-normal max-sm:col-span-3 sm:px-3 sm:py-3">{sweep(i)}<span className="relative">{l.description}</span></th>
                <td role="cell" data-name="Ordered" className={cell}>{l.ordered} × <Flag on={price} checked={step > i}>{money(l.order_price)}</Flag></td>
                <td role="cell" data-name="Received" className={cell}><Flag on={over} checked={step > i}>{l.received}</Flag></td>
                <td role="cell" data-name="Billed" className={cell}><Flag on={over} checked={step > i}>{l.billed}</Flag> × <Flag on={price} checked={step > i}>{money(l.billed_price)}</Flag></td>
              </tr>
            );
          })}
          <tr role="row" className={row(rows - 1)}>
            <th role="rowheader" scope="row" className="px-2 py-1.5 font-sans text-sm font-normal max-sm:col-span-3 sm:px-3 sm:py-3">{sweep(rows - 1)}<span className="relative">Bank account</span></th>
            <td role="cell" data-name="On file" className={`${cell} break-all`}>{c.bankOnFile}</td>
            <td role="cell" className="max-sm:hidden" />
            <td role="cell" data-name="Printed" className={`${cell} break-all max-sm:col-start-3`}><Flag on={has("BANK_CHANGED")} checked={step >= rows}>{c.bankPrinted}</Flag></td>
          </tr>
        </tbody>
      </table>
      <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2 border-t border-line pt-4 text-sm">
        <span className="text-soft">Total with {c.taxRate}% tax</span><strong className="font-mono text-base font-medium">{money(c.total)} {c.currency}</strong>
      </div>
      <div aria-live="polite" className="mt-6 min-h-44">
        {done && (
          <div className="grid gap-5 sm:grid-cols-[auto_1fr] sm:items-start">
            <motion.p initial={{ opacity: 0, scale: 1.8, rotate: -14 }} animate={{ opacity: 1, scale: 1, rotate: -4 }} transition={{ type: "spring", stiffness: 340, damping: 17 }} className={`justify-self-start rounded-md border-2 px-4 py-2 font-mono text-lg font-medium ${tone}`}>
              {verdicts[c.decision]}
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="space-y-1.5 leading-relaxed">
              {reasons(c).map((r, i) => <p key={r} className={i ? "text-soft" : "font-medium"}>{r}</p>)}
              <button type="button" onClick={restart} className="flex min-h-10 items-center gap-2 text-sm text-soft hover:text-text"><Replay /> Check again</button>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
}

export function ThreewayDemo() {
  const [picked, setPicked] = useState(0);
  return (
    <motion.div id="demo" tabIndex={-1} aria-labelledby="demo-title" role="region" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, margin: "0px 0px -8% 0px" }} transition={{ duration: 0.55 }} className="mt-14">
      <h3 id="demo-title" className="text-2xl font-semibold tracking-tight">Try Threeway</h3>
      <p className="mt-2 max-w-2xl leading-relaxed text-soft">Choose an invoice and watch the checks run. Threeway’s own code made every decision shown here, and this page replays the saved results. All companies are invented.</p>
      <div className="mt-6 grid overflow-hidden rounded-xl border border-line bg-card lg:grid-cols-[15rem_1fr]">
        <fieldset className="border-b border-line p-3 lg:border-b-0 lg:border-r">
          <legend className="sr-only">Invoice</legend>
          <div className="flex flex-wrap gap-1 lg:flex-col">
            {cases.map((c, i) => (
              <label key={c.file} className={`relative flex min-h-11 cursor-pointer items-center rounded-lg px-3 text-[15px] transition-colors has-focus-visible:outline-2 has-focus-visible:outline-cyan ${picked === i ? "text-text" : "text-soft hover:text-text"}`}>
                <input type="radio" name="case" className="sr-only" checked={picked === i} onChange={() => setPicked(i)} />
                {picked === i && <motion.span layoutId="case" className="absolute inset-0 rounded-lg border border-line bg-raise" transition={{ type: "spring", stiffness: 480, damping: 36 }} />}
                <span className="relative">{c.label}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <Result key={picked} c={cases[picked]} />
      </div>
    </motion.div>
  );
}
