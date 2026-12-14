# Solo Business OS — The 20/80 Zero-Server Solo Business OS Edition for 1-Person Companies

**English** | [Tiếng Việt](README.vi.md)

[![License](https://img.shields.io/badge/License-MIT-22c55e)](LICENSE)
[![Edition](https://img.shields.io/badge/Edition-FREE%20Open%20Core-0ea5e9)](#free-vs-pro-comparison)
[![Solo Business OS Compatible](https://img.shields.io/badge/Solo Business OS%20%26%20Clipmart-Importable%20Template-10b981)](solo-business-os-company/company.json)
[![Zero Dependencies](https://img.shields.io/badge/Runtime-Node.js%2018%2B%20Zero--Deps-16a34a)](#quick-start)

> **Inspired by [`solo-business-osai/solo-business-os`](https://github.com/solo-business-osai/solo-business-os) (121k★), stripped down to the 20% that drives 80% of real revenue, cash & audit safety for a 1-person business.**
>
> Import directly into **Solo Business OS / Clipmart** (`solo-business-os-company/company.json`) **OR** run **Zero-Server** on Windows, macOS, and Linux inside **Claude Code, OpenAI Codex, Cursor, OpenClaw, Gemini CLI, and Antigravity** — with **no embedded PostgreSQL, no Windows symlink `EPERM` bugs, and outsourced VAT issuance backed by an independent Self-Audit cross-check gate** so your external accountant's filings never contradict real bank & stock books.

---

## Why 20/80? What We Cut vs. What We Kept

| Cut (80% Enterprise Bloat Removed) | Kept (20% Driving 80% of Solo Revenue & Cash) |
| :--- | :--- |
| ❌ Heavy local Node/PostgreSQL servers & Linux symlinks (eliminates Windows `EPERM` & auth drop issues) | ✅ **1 Founder ("Board") + Lean AI Roles + 3 Calm Heartbeats** (Daily 5m · Weekly 15m · Monthly 30m) |
| ❌ Manual VAT invoice issuance & tax-portal filing *(outsourced to external accountant)* | ✅ **Fail-Closed 3-Way Stock Tie-Out, Real Bank Cash Reconciliation & 4-Layer Tax Self-Audit** (cross-check your external accountant before filing so you never risk tax penalties!) |
| ❌ HR, payroll, Jira, 200+ generic chat personas, US-only cold-email SaaS bloat | ✅ **4 Cash-Generating Lanes:** Product R&D · Sales/Dealers · Lean Marketing · Inventory & Cash Control |

---

## Quick Start (Zero Dependencies · Windows / macOS / Linux)

### Option 1 — Run the Deterministic Stock & Cash Tie-Out Engine Locally (3 seconds)
```bash
git clone https://github.com/startoheroproducts/solo-business-os.git
cd solo-business-os
node scripts/calc_solo_starter.mjs --input examples/sample_starter.json --out-dir outputs/starter_demo
```

### Option 2 — Install Skills Into Claude Code, Codex, Cursor, Solo Business OS, Antigravity
```bash
# Copy clean self-contained skills (no symlinks — 100% Windows safe)
node scripts/install_skills.mjs --target all

# Or via Agent Skills CLI (skills.sh)
npx skills add startoheroproducts/solo-business-os -g
```

### Option 3 — Import Into Solo Business OS / Clipmart
```bash
npx solo-business-osai company import --from https://github.com/startoheroproducts/solo-business-os/tree/main/solo-business-os-company
```

---

## Free vs. PRO Comparison

| Feature | FREE (`solo-business-os` · MIT) | PRO (`solo-business-os-pro` · Commercial) |
| :--- | :---: | :---: |
| 20/80 Solo Control Plane + `🟢/🟡/🔴` Evidence Tags + Board Gate | ✅ | ✅ |
| Solo Business OS / Clipmart Company Template (`solo-business-os-company/company.json`) | 2 Starter Roles | **Full 4 Roles + Budget Caps + Heartbeats** |
| Product R&D + Lean Marketing + Sales/Dealer Playbooks & Skill Bridges | Starter Framework | **5 Deep Pro Skills + Bridges to Existing User Skills** |
| 3-Way Stock Reconciliation & Real Bank Cash Tie-Out (Fail-Closed) | Starter CLI (`.md` + `.json`) | **Full Engine + 4-Tab Live-Formula Excel (`.xlsx`, 58+ formulas)** |
| ROP Reorder Alerts, FEFO Near-Expiry (<90d), Slow-Moving Capital (>60d) | — | ✅ |
| Duplicate Transaction Detector + AR Aging (>7d / >15d) + **4-Layer Tax Self-Audit (Revenue/Cost/VAT Rounding/Cash-Limit)** | Starter Cross-Check | **Full 4-Layer Self-Audit + Tab 4 Excel** |
| Private Local Config (`*.local.*`) & Zero-Leak Gitignore Boundary | — | ✅ |

> **Want the 4-Tab Live-Formula Excel Engine, ROP/FEFO alerts, Duplicate Detector & Full 4-Role Solo Business OS Pro Pack?** See **`solo-business-os-pro`** and [`docs/SOLO-BUSINESS-OS_SEO_PUBLISH_PLAYBOOK.md`](docs/SOLO-BUSINESS-OS_SEO_PUBLISH_PLAYBOOK.md).

---

## Multi-Harness Auto-Discovery Included
- `AGENTS.md` & `.agents/skills/` — OpenAI Codex, Muse Code, Gemini CLI, Solo Business OS
- `.claude-plugin/marketplace.json` — Claude Code plugin marketplace
- `.codex/config.toml` — OpenAI Codex native config
- `plugin.json` — Google Antigravity plugin
- `solo-business-os-company/company.json` — Solo Business OS & Clipmart importable company template
- `package.json` — npm / `npx` registry distribution


## Support / Pro

Free edition (MIT). The Pro edition adds the full month-close engine, 4-tab live-formula Excel, ROP/FEFO alerts and duplicate detection. Support or buy Pro via [PayPal.me/Uyenlovenatural](https://www.paypal.me/Uyenlovenatural) — note the product name in your payment message; access is granted after payment confirmation.
