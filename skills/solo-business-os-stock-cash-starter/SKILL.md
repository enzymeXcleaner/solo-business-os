---
name: solo-business-os-stock-cash-starter
version: 3.0.0
description: >-
  Starter 3-way inventory reconciliation and monthly cash in/out bank tie-out
  for 1-person businesses (Solo Business OS FREE). Catches stock variance
  and cash mismatches fail-closed without VAT filing clutter. Trigger on:
  "stock reconciliation", "cash tie-out", "monthly close", "đối soát kho",
  "tiền ra vào cuối tháng", "kho có lệch không", "tháng này lãi thật không".
---

# Solo Business OS — Starter Stock & Cash Tie-Out (FREE)

## Core Formulas (Fail-Closed)
1. **3-Way Stock Tie-Out:**
   `Book Closing = Opening + Inbound - Sold - Promo/Damaged + Return Inbound`
   `Variance = Actual Physical Count - Book Closing` (must equal `0` to `PASS`).
2. **Real Bank Cash Tie-Out:**
   `Book Closing Cash = Opening Cash + Total Cash In - Total Cash Out`
   `Cash Variance = Actual Bank & Cash Balance - Book Closing Cash` (must equal `0` to `PASS`).

## How to Run the Included Zero-Dependency Checker
```bash
node scripts/calc_solo_starter.mjs --input examples/sample_starter.json --out-dir outputs/starter_demo
```

## Free vs. PRO Scope
- **Included in FREE:** Starter 3-way stock check + bank cash tie-out + Markdown & JSON report.
- **Available in PRO (solo-business-os-pro):** 4-tab live-formula Excel (`.xlsx`, 58+ formulas), ROP reorder alerts, FEFO near-expiry & slow-moving capital warnings, duplicate transaction detection, AR aging (>7d / >15d), outsourced-accountant VAT handoff sheet, and direct private connectors to your existing skills.
