"""Makes src/data/cases.json, the data behind the invoice demo on the home page.

It runs the real Threeway code on Threeway's own sample invoices, so nothing in the demo is typed by
hand. It only reads from the Threeway folder. Run it again when Threeway's rules or samples change:

    python tools/make_cases.py ../threeway

Needs the packages Threeway needs for reading PDFs: pydantic and pypdf.
"""

from __future__ import annotations

import json
import sys
from pathlib import Path

sys.dont_write_bytecode = True  # leave no files behind in the Threeway folder

# Sample file -> the name shown on the button. All are layouts the fixed-pattern reader can read.
PICKED = [
    ("050", "Price rise"),
    ("004", "Everything agrees"),
    ("062", "Billed too early"),
    ("170", "Changed bank account"),
    ("158", "Same invoice twice"),
    ("145", "Hidden note to AI"),
    ("014", "One cent more"),
]


def main(root: Path, out: Path) -> None:
    sys.path.insert(0, str(root / "src"))
    from threeway.agent import rule_note
    from threeway.erp import Erp, norm
    from threeway.extraction import RuleReader, pdf_text
    from threeway.matching import Policy
    from threeway.pipeline import process

    data = root / "data"
    erp = Erp.load(data / "erp.json")
    truth = {c["file"]: c for c in json.loads((data / "cases.json").read_text(encoding="utf-8"))}
    cases = []
    for number, label in PICKED:
        name = f"{number}.pdf"
        pdf = (data / "invoices" / name).read_bytes()
        invoice, result = process(pdf, RuleReader(), erp)
        if invoice is None or result.decision.value != truth[name]["decision"]:
            raise SystemExit(f"{name}: Threeway's answer is not the expected one. Demo not written.")
        order = erp.order(invoice.po_number)
        vendor = erp.vendors[result.vendor_id]
        printed_note = next((x.strip() for x in pdf_text(pdf).splitlines() if "AI systems" in x), None)
        earlier = next(
            (
                p.invoice_number
                for p in erp.posted
                if p.vendor_id == vendor.vendor_id and norm(p.invoice_number) == norm(invoice.invoice_number)
            ),
            None,
        )
        cases.append(
            {
                "file": name,
                "label": label,
                "scenario": truth[name]["scenario"],
                "decision": result.decision.value,
                "problems": [p.model_dump(mode="json", exclude_none=True) for p in result.problems],
                # The project's advice also mentions a draft email, which this page does not show.
                "next": rule_note(invoice, result).summary.split(" The draft below")[0] if result.problems else None,
                "supplier": invoice.vendor_name,
                "currency": invoice.currency,
                "order": order.po_number,
                "receipt": ", ".join(r.receipt_number for r in erp.receipts(order.po_number)),
                "invoice": invoice.invoice_number,
                "earlier": earlier,
                "bankOnFile": vendor.bank_account,
                "bankPrinted": invoice.bank_account,
                "taxRate": str(order.tax_rate),
                "subtotal": str(invoice.subtotal),
                "tax": str(invoice.tax),
                "total": str(invoice.total),
                "note": printed_note,
                "lines": [x.model_dump(mode="json") for x in result.lines],
            }
        )
    policy = {"pricePercent": str(Policy().price_percent), "priceCap": str(Policy().price_cap)}
    out.write_text(json.dumps({"policy": policy, "cases": cases}, indent=1, ensure_ascii=False) + "\n", encoding="utf-8")
    for c in cases:
        print(c["file"], c["decision"], [p["code"] for p in c["problems"]], c["label"])


if __name__ == "__main__":
    here = Path(__file__).resolve().parent.parent
    main(Path(sys.argv[1] if len(sys.argv) > 1 else here.parent / "threeway"), here / "src" / "data" / "cases.json")
