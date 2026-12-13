---
name: solo-business-os-control-plane
version: 3.0.0
description: >-
  20/80 Solo Founder Control Plane (Solo Business OS FREE). Runs a 1-person
  physical-goods or wholesale business with 4 lean lanes (Product R&D, Sales,
  Marketing, Stock & Cash) — zero server/Postgres bloat and zero VAT tax-filing
  clutter (outsourced accountant model). Trigger on: "solo-business-os", "solo
  business os", "solo-business-os solo", "one-person business", "weekly ceo brief",
  "vận hành 1 người", "báo cáo tuần CEO".
---

# Solo Business OS — Solo Control Plane (FREE · 20/80 Edition)

> **Core rule:** Keep the **20%** of workflows that create **80%** of revenue and real cash. Cut heavy infrastructure (no local Postgres server, no 200-persona bloat, no VAT/tax filing — hand VAT to an outsourced accountant).

## Step 0 — Adaptive Speed Router
- **QUICK Mode:** Single lookup, 1 copy rewrite, or 1 SKU check → answer directly (0–1 question).
- **DEEP Mode:** Product launch decision, stock reconciliation, monthly cash close, or weekly CEO brief → enforce Evidence Tags + Tie-Out Gate + Board Approval Gate.

## Step 1 — 4 Lean Solo Lanes
1. **R&D New Products:** Run VoC pain-point scan first, check margin/COGS & legal feasibility, lock `PROVISIONAL` when data is missing.
2. **Sales & Dealers:** Prioritize high-margin repeat buyers, never auto-send outreach, hand off closed orders directly to Stock & Cash.
3. **Lean Marketing:** Focus on 3-second visual hooks, humanized copy (zero AI clichés + fact-lock), and real MER (Revenue / Ad Spend).
4. **Stock & Monthly Cash Close:** Load `solo-business-os-stock-cash-starter` to run fail-closed 3-way stock count and bank cash tie-out (no VAT filing).

## Step 2 — 4 Non-Negotiable Solo Guardrails
1. **Evidence Tags:** Mark every metric `🟢 VERIFIED`, `🟡 ESTIMATED`, or `🔴 UNVERIFIED` (never fabricate numbers).
2. **Fail-Closed Tie-Out:** If physical stock or bank balance does not match book records, flag `FAIL` — never insert silent "plug" adjustments.
3. **Board Approval Gate:** Pause for explicit founder approval before sending customer messages, placing supplier POs, publishing ads, or editing closed periods.
4. **Outsourced VAT Boundary:** Flag invoices needing VAT for the external accountant instead of attempting tax filings.
