#!/usr/bin/env node
/**
 * FREE Starter Edition — Solo Stock, Cash & Outsourced-Tax Self-Audit Checker (Zero Dependencies).
 *
 * Principle: Solo businesses outsource VAT issuance & tax filing to an external accountant,
 * BUT KEEP independent Self-Audit cross-checks so tax filings never contradict real bank/stock records.
 *
 * Usage:
 *   node scripts/calc_solo_starter.mjs --input examples/sample_starter.json --out-dir outputs/starter_demo
 */
'use strict';

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

function parseArgs(argv) {
  const args = {};
  for (let i = 2; i < argv.length; i++) {
    if (argv[i].startsWith('--')) {
      const k = argv[i].slice(2);
      const next = argv[i + 1];
      if (!next || next.startsWith('--')) args[k] = true;
      else {
        args[k] = next;
        i++;
      }
    }
  }
  return args;
}

export function runStarterCheck(input) {
  const currency = input.currency || 'USD';
  const skus = (input.inventory || []).map((item) => {
    const book =
      Number(item.opening_qty || 0) +
      Number(item.inbound_qty || 0) -
      Number(item.sold_qty || 0) -
      Number(item.promo_damaged_qty || 0) +
      Number(item.return_inbound_qty || 0);
    const actual = Number(item.actual_count_qty ?? 0);
    const variance = actual - book;
    const cost = Number(item.unit_cost || 0);
    return {
      sku: String(item.sku || ''),
      name: String(item.name || ''),
      book_closing_qty: book,
      actual_count_qty: actual,
      variance_qty: variance,
      variance_value: variance * cost,
      stock_value: actual * cost,
      tieout_pass: variance === 0,
    };
  });

  const stockTieoutPass = skus.every((r) => r.tieout_pass);
  const totalStockValue = skus.reduce((s, r) => s + r.stock_value, 0);

  const txs = input.cash_transactions || [];
  const totalIn = txs.filter((t) => String(t.direction).toUpperCase() === 'IN').reduce((s, t) => s + Number(t.amount || 0), 0);
  const totalOut = txs.filter((t) => String(t.direction).toUpperCase() === 'OUT').reduce((s, t) => s + Number(t.amount || 0), 0);
  const openingCash = Number(input.cash_summary?.opening_cash || 0);
  const actualCash = Number(input.cash_summary?.actual_bank_plus_cash || 0);
  const bookCash = openingCash + totalIn - totalOut;
  const cashVariance = actualCash - bookCash;
  const cashTieoutPass = cashVariance === 0;

  // Independent Self-Audit against Outsourced Accountant draft tax numbers
  const extTax = input.external_tax_report || null;
  let taxSelfAudit = {
    enabled: false,
    tieout_pass: true,
    reported_revenue: null,
    actual_cash_in_basis: totalIn,
    revenue_variance: 0,
    reported_input_expenses: null,
    actual_cash_out_basis: totalOut,
    expense_doc_gap: 0,
  };
  if (extTax) {
    const repRev = Number(extTax.reported_revenue ?? 0);
    const repExp = Number(extTax.reported_input_expenses ?? 0);
    const revBasis = Number(extTax.expected_revenue_basis ?? totalIn);
    const expBasis = Number(extTax.expected_expense_basis ?? totalOut);
    const revVar = repRev - revBasis;
    const expGap = expBasis - repExp;
    taxSelfAudit = {
      enabled: true,
      tieout_pass: revVar === 0 && expGap <= 0,
      reported_revenue: repRev,
      actual_cash_in_basis: revBasis,
      revenue_variance: revVar,
      reported_input_expenses: repExp,
      actual_cash_out_basis: expBasis,
      expense_doc_gap: expGap,
    };
  }

  return {
    period: input.period || 'YYYY-MM',
    currency,
    overall_tieout_status: stockTieoutPass && cashTieoutPass && taxSelfAudit.tieout_pass ? 'PASS' : 'FAIL',
    stock: {
      tieout_pass: stockTieoutPass,
      total_stock_value: totalStockValue,
      mismatched_count: skus.filter((r) => !r.tieout_pass).length,
      rows: skus,
    },
    cash: {
      tieout_pass: cashTieoutPass,
      opening_cash: openingCash,
      total_in: totalIn,
      total_out: totalOut,
      net_cashflow: totalIn - totalOut,
      book_closing_cash: bookCash,
      actual_cash: actualCash,
      variance: cashVariance,
    },
    tax_self_audit: taxSelfAudit,
  };
}

function toMarkdown(res) {
  const rows = res.stock.rows
    .map(
      (r) =>
        `| \`${r.sku}\` | ${r.name} | ${r.book_closing_qty} | ${r.actual_count_qty} | ${r.variance_qty} | ${r.tieout_pass ? 'PASS' : 'FAIL'} |`
    )
    .join('\n');

  const taxBlock = res.tax_self_audit.enabled
    ? `## 3. Outsourced Tax Self-Audit (Before Filing Approval)
- **Accountant Reported Revenue vs. Basis:** ${res.tax_self_audit.reported_revenue.toLocaleString('en-US')} vs. ${res.tax_self_audit.actual_cash_in_basis.toLocaleString('en-US')} ${res.currency} → Variance: **${res.tax_self_audit.revenue_variance.toLocaleString('en-US')} ${res.currency}**
- **Operating Outflow vs. Input Expense Invoices:** ${res.tax_self_audit.actual_cash_out_basis.toLocaleString('en-US')} vs. ${res.tax_self_audit.reported_input_expenses.toLocaleString('en-US')} ${res.currency} → Missing Invoice Gap: **${res.tax_self_audit.expense_doc_gap.toLocaleString('en-US')} ${res.currency}**
- **Self-Audit Gate:** **${res.tax_self_audit.tieout_pass ? 'PASS — SAFE TO APPROVE FILING' : 'FAIL — HOLD FILING & RECONCILE WITH ACCOUNTANT'}**`
    : `## 3. Outsourced Tax Self-Audit
- *Not supplied in input JSON (\`external_tax_report\`). Add accountant draft totals before approving tax submission.*`;

  return `# Solo Monthly Starter Close & Self-Audit — ${res.period}

> **Overall Tie-Out Gate:** \`${res.overall_tieout_status}\` (Stock: \`${res.stock.tieout_pass ? 'PASS' : 'FAIL'}\` · Cash: \`${res.cash.tieout_pass ? 'PASS' : 'FAIL'}\` · Tax Self-Audit: \`${res.tax_self_audit.tieout_pass ? 'PASS' : 'FAIL'}\`) · Currency: \`${res.currency}\`

## 1. Cash In / Cash Out Summary (VAT Issuance Outsourced — Self-Audit Kept)
- **Opening Cash:** ${res.cash.opening_cash.toLocaleString('en-US')} ${res.currency}
- **Total Cash In:** ${res.cash.total_in.toLocaleString('en-US')} ${res.currency}
- **Total Cash Out:** ${res.cash.total_out.toLocaleString('en-US')} ${res.currency}
- **Book Closing Cash:** ${res.cash.book_closing_cash.toLocaleString('en-US')} ${res.currency}
- **Actual Bank + Cash Balance:** ${res.cash.actual_cash.toLocaleString('en-US')} ${res.currency}
- **Cash Variance:** **${res.cash.variance.toLocaleString('en-US')} ${res.currency}** (${res.cash.tieout_pass ? 'PASS' : 'FAIL — DO NOT PLUG'})

## 2. 3-Way Stock Count Reconciliation
| SKU | Product | Book Closing | Actual Count | Variance | Gate |
| :--- | :--- | ---: | ---: | ---: | :---: |
${rows}

${taxBlock}

---
*Upgrade to PRO for 4-tab live-formula Excel (.xlsx), 4-layer VAT rounding & cash-threshold audit, ROP/FEFO alerts, duplicate detection, and AR aging.*
`;
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));
if (isMain) {
  const args = parseArgs(process.argv);
  if (!args.input) {
    console.error('Usage: node scripts/calc_solo_starter.mjs --input <starter.json> [--out-dir <dir>]');
    process.exit(1);
  }
  const inputPath = path.resolve(args.input);
  const raw = JSON.parse(fs.readFileSync(inputPath, 'utf8'));
  const res = runStarterCheck(raw);
  const outDir = path.resolve(args['out-dir'] || path.join(path.dirname(inputPath), '..', 'outputs', 'starter'));
  fs.mkdirSync(outDir, { recursive: true });
  const mdPath = path.join(outDir, `Starter_Close_${res.period}.md`);
  const jsonPath = path.join(outDir, `starter_close_${res.period}.json`);
  fs.writeFileSync(mdPath, toMarkdown(res), 'utf8');
  fs.writeFileSync(jsonPath, JSON.stringify(res, null, 2), 'utf8');
  console.log(
    JSON.stringify(
      {
        status: 'OK',
        overall_tieout_status: res.overall_tieout_status,
        tax_self_audit_pass: res.tax_self_audit.tieout_pass,
        outputs: { markdown: mdPath, json: jsonPath },
      },
      null,
      2
    )
  );
}
