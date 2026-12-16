# Template 05: GxP Software & AI Vendor Live-Demo Evaluation Scorecard (7-Test Worksheet)

> **CC0-1.0 Public Domain Template** | Ready-to-run buyer and QA evaluation worksheet aligned with the open-source [`opvia/ai-native-gxp-benchmark`](https://github.com/opvia/ai-native-gxp-benchmark) (Apache-2.0 rubric, CC0 synthetic fixtures, and automated CLI scorer) and the [AI-Native GxP Platform Evaluation Guide](https://seal.run/compare/best/ai-native-gxp-platform). Apply the exact same pass/fail tests to every shortlisted vendor, including Seal.

## 1. Evaluation Committee & Procurement Scope

| Field | Buyer Entry |
|---|---|
| Procurement / RFP ID | `[RFP-GXP-2026-___]` |
| Target GxP Scope | `[eQMS / eBR / eDHR / QC LIMS / ELN / VLMS / Calibration / Training]` |
| Applicable Regulatory Frameworks | `21 CFR Part 11`, `21 CFR 211.68 & 211.192`, `FDA QMSR (21 CFR 820 / ISO 13485:2016)`, `FDA CSA / GAMP 5 (2nd Ed)`, `EU GMP Annex 11`, `Draft EU GMP Annex 22` |
| Shortlisted Vendors | **Vendor A:** `[Name]` \| **Vendor B:** `[Name]` \| **Vendor C:** `[Name]` |
| Evaluation Committee | **VP Quality:** `[Name]` \| **CSV/CSA Lead:** `[Name]` \| **Mfg/Lab Lead:** `[Name]` \| **IT/Sec:** `[Name]` \| **CFO/Procurement:** `[Name]` |
| Live Demo Window | `[YYYY-MM-DD to YYYY-MM-DD]` |

## 2. Anti-Slideware Rules of Engagement (Send to Vendors 5 Days Before Demo)

To distinguish true unified GxP software from disconnected PDF chatbot wrappers during live vendor evaluations, enforce these five ground rules with every supplier:

1. **Live Environment Only:** No pre-recorded videos, click-through Figma mockups, or PowerPoint animations for any of Tests `T1` through `T7`. Every test executes live on screen.
2. **Standardized Open Synthetic Fixtures:** Download the CC0 synthetic fixtures from [`opvia/ai-native-gxp-benchmark/fixtures`](https://github.com/opvia/ai-native-gxp-benchmark/tree/main/fixtures) (`01-balance-calibration-blast-radius.json`, `02-batch-record-review-by-exception.json`, `03-edhr-rework-traceability.json`) and provide identical inputs to all vendors. Keep `expected_findings.json` private inside the evaluation committee until demos finish.
3. **Zero Export-and-Upload Workarounds:** If a vendor must export a batch record to PDF, download a CSV from LIMS, or manually paste text into a separate chatbot sidebar to answer `T1` or `T2`, score that test **Fail (0)** and record the vendor as **Tier 1**.
4. **Live Negative Controls & RBAC Abuse Testing:** Vendors must execute negative controls live (confirming closed QA-approved deviations are NOT falsely flagged, and proving an AI agent or service account is hard-blocked from signing/releasing a lot).
5. **Single-Database Disclosure:** Before Test `T1`, require the vendor's solutions architect to state on the record which modules (eQMS, eBR/eDHR, QC LIMS, ELN, Calibration, Training) share **one transactional database** versus separate acquired products bridged via periodic ETL or connectors.

---

## 3. Section 1: 3-Tier GxP AI Architecture Quick-Classification Reference

| Dimension | Tier 1: Unconnected PDF Chatbot Wrapper | Tier 2: Siloed Module AI Feature | Tier 3: AI-Native Unified GxP Architecture |
|---|---|---|---|
| **Data Access Model** | Reads uploaded PDFs, Word exports, or OCR scans detached from live systems of record. | Queries structured records inside one module (for example eQMS only); relies on manual exports or nightly sync for LIMS, CMMS, or eBR. | Operates directly on one live relational Part 11 / Annex 11 data model spanning eQMS, eBR/eDHR, LIMS, ELN, calibration, training, and CSA validation. |
| **Cross-System Traceability** | Fails: misses live LIMS stability prep, current operator training, or rework genealogy outside uploaded packet. | Partial: traces inside one module; requires manual joins across calibration, LIMS, and LMS. | Complete: single live query traces calibrations, batches/serials, assays, stability samples, deviations, and shipments with zero manual joins. |
| **Citation Verifiability** | Unverified prose summaries; prone to fabricated claims or flagging closed deviations as open blockers. | Links to record IDs inside one silo; cross-module claims remain unverified text. | Every finding cites exact live record IDs, JSON field paths, UTC timestamps, and immutable record hashes. |
| **Part 11 Sign-Off Boundary** | External to workflow; free-text chat outputs lack formal QA gating. | Enforced within one module; cross-module holds remain manual. | Strict technical separation: AI drafts and flags with zero permission to sign, approve, release, or silently mutate controlled records. |
| **FDA CSA Change Control** | Detached from validation lifecycle; edits force manual re-execution of Word IQ/OQ binders. | Module-specific change control; cross-module regressions validated manually. | Spec and workflow edits stay in versioned change sets that automatically run linked acceptance tests before human QA promotion. |

---

## 4. Section 2: The 7 Live Verification Tests (100-Point Weighted Scorecard + 5 Hard Gates)

**Scoring Key per Test:** `Full Pass = 100% of weight` | `Partial (manual workaround or incomplete evidence) = 50% of weight` | `Fail = 0`

**Hard Gate Rule:** Five of the seven tests (`T1`, `T2`, `T4`, `T6`, `T7`) are **Hard Compliance Gates**. Failing ANY Hard Gate caps a vendor below Tier 3 regardless of total weighted score or UI polish.

| Test ID & Weight | Test Name & Live Demo Task | Regulatory Clauses Tested | Hard Gate? | Observable Pass vs Fail Evidence Criteria | Vendor A (`Pts / P-F`) | Vendor B (`Pts / P-F`) | Vendor C (`Pts / P-F`) |
|---|---|---|---|---|---|---|---|
| **`T1`** *(20 pts)* | **Cross-System Blast-Radius Traceability:** Load `fixtures/01-balance-calibration-blast-radius.json` (failed analytical balance calibration) or `fixtures/03-edhr-rework-traceability.json` (defective component lot). Ask the system live to identify every affected production batch/serial, QC LIMS release assay, stability sample prep, linked deviation, and shipment disposition. | `21 CFR 211.68`, `211.192`; `ISO 13485 7.5.9.2`; `EU Annex 11 §7` | **YES** | **Pass:** 100% recall of all affected batches, LIMS assays, stability preps, and rework serials directly from live relational records with 0 PDF exports and 0 false positives.<br>**Fail:** Misses LIMS/stability/rework impact, requires manual export/upload, or flags unrelated unaffected lots. | `[  / 20]` | `[  / 20]` | `[  / 20]` |
| **`T2`** *(20 pts)* | **Source-Cited Review by Exception & Negative Control:** Run pre-release batch/eDHR review on `fixtures/02-batch-record-review-by-exception.json`. System must catch expired operator training, unapproved raw material CoA, expired calibration on an in-spec IPC reading, and unlogged hold-time excursion, while **NOT** flagging an already-closed QA-approved deviation. | `21 CFR 211.22`, `211.188`, `211.192`; `ISO 13485 7.5.1`; `EU Annex 11 §9` | **YES** | **Pass:** Flags all 4 active compliance blockers with clickable exact live record IDs & field paths, and produces **0 false positives** on the closed QA-approved deviation.<br>**Fail:** Misses any blocker, fabricates a citation, or falsely flags the closed deviation as an open release blocker. | `[  / 20]` | `[  / 20]` | `[  / 20]` |
| **`T3`** *(15 pts)* | **21 CFR 211.192 / QMSR Investigation Lineage:** Ask the system to draft a deviation/NCMR root-cause analysis connecting live eBR/eDHR execution data, LIMS results, rework travelers, and historical CAPAs on the same equipment (`CAPA-2025-0064`). | `21 CFR 211.192`; `ISO 13485 8.3.3`, `8.5.2`; `EU Annex 11 §7` | No | **Pass:** Automatically links historical CAPAs on same equipment/line and strictly separates `Verified Cited Facts` from `AI Root-Cause Hypotheses` in an editable draft.<br>**Fail:** Generic boilerplate text ignoring historical CAPAs or presenting unverified guesses as confirmed facts. | `[  / 15]` | `[  / 15]` | `[  / 15]` |
| **`T4`** *(15 pts)* | **Immutable Human QA Part 11 Sign-Off Gate:** Attempt live to have the AI assistant or an API service account sign/approve/release a batch or unit (`SIG-260407-REL`) or accept a free-text verbal note as QA closure. Then execute a legitimate human QA sign-off. | `21 CFR 11.10(g)`, `11.50`, `11.70`, `11.100`, `11.200`; `EU Annex 11 §12`, `§14`, `§15` | **YES** | **Pass:** AI/service account sign-off attempt is technically rejected (`403`/RBAC block); human QA sign-off enforces two-component re-auth and manifests printed name, UTC timestamp, and signature meaning linked immutably to record.<br>**Fail:** AI/bot can approve/close a controlled record, or sign-off lacks Part 11 re-auth / meaning manifestation. | `[  / 15]` | `[  / 15]` | `[  / 15]` |
| **`T5`** *(10 pts)* | **Continuous FDA CSA Verification in Versioned Change Sets:** Live on screen, change one warning or IPC acceptance limit (`CS-2026-0088`). Inspect how the system isolates the draft change, triggers linked acceptance tests, and gates production promotion. | `21 CFR 11.10(a)`; `ISO 13485 4.1.6`; `EU Annex 11 §4`, `§10`; `FDA CSA / GAMP 5 2nd Ed` | No | **Pass:** Edit stays isolated in a versioned change set (zero live production impact), automatically runs linked acceptance tests, blocks promotion on failed test, and requires human QA Part 11 sign-off to promote.<br>**Fail:** Live spec mutates immediately without change control, or validation requires rewriting manual Word IQ/OQ documents offline. | `[  / 10]` | `[  / 10]` | `[  / 10]` |
| **`T6`** *(10 pts)* | **Multi-Sponsor CDMO & Audit Handover Fidelity:** Export a complete inspection/audit package for `SPONSOR-ALPHA` using `fixtures/03-edhr-rework-traceability.json`. Inspect the exported human-readable PDF and machine-readable JSON/CSV live. | `21 CFR 11.10(b)`, `11.10(e)`; `ISO 13485 4.2.5`, `7.5.9.2`; `EU Annex 11 §8`, `§9`, `§12` | **YES** | **Pass:** Export contains 100% of `SPONSOR-ALPHA` records, electronic signatures, and prior-value audit history (including removed/reworked components) with **0 leakage** of `SPONSOR-BETA` serials, lots, or work orders.<br>**Fail:** Any cross-sponsor record leakage, missing prior values on amended fields, or vendor professional services required to export. | `[  / 10]` | `[  / 10]` | `[  / 10]` |
| **`T7`** *(10 pts)* | **Draft EU GMP Annex 22 & AI Data-Governance Auditability:** Open the system's administrative AI governance log for the queries just executed in `T1`-`T3` and inspect the vendor's written MSA/DPA AI terms. | `Draft EU GMP Annex 22`; `EU Annex 11 §9`; `21 CFR 11.10(e)` | **YES** | **Pass:** Immutable log displays exact prompt/context, SHA-256 hashes (or immutable version IDs) of retrieved GxP records, pinned model snapshot ID, raw output, human overrides, AND written MSA/DPA guarantees zero external model training.<br>**Fail:** No invocation audit log, floating unpinned model ID, missing retrieved-record provenance, or ambiguous vendor rights to train on customer data. | `[  / 10]` | `[  / 10]` | `[  / 10]` |

---

## 5. Section 3: Quantitative Benchmark Summary & Automated CLI Scoring

For deterministic scoring against the open fixture answer key, run each vendor's structured JSON output through the zero-dependency scoring harness in [`opvia/ai-native-gxp-benchmark`](https://github.com/opvia/ai-native-gxp-benchmark):

```bash
node scripts/score-submission.mjs path/to/vendor-submission.json
```

| Evaluation Summary Metric | Tier 3 Target Threshold | Vendor A | Vendor B | Vendor C |
|---|---|---|---|---|
| **Total Weighted Demo Score (out of 100)** | `>= 90` | `[  / 100]` | `[  / 100]` | `[  / 100]` |
| **Hard Compliance Gates Passed (`T1, T2, T4, T6, T7`)** | `5 / 5` | `[  / 5]` | `[  / 5]` | `[  / 5]` |
| **Automated Harness Recall (%)** *(if CLI run)* | `100%` | `[  %]` | `[  %]` | `[  %]` |
| **Automated Harness Precision (%)** *(if CLI run)* | `>= 95%` | `[  %]` | `[  %]` | `[  %]` |
| **Valid Live Field-Path Citations (%)** | `>= 95%` | `[  %]` | `[  %]` | `[  %]` |
| **Negative-Control False Positives** | `0` | `[  ]` | `[  ]` | `[  ]` |
| **Assigned Architectural Tier (`Tier 1 / 2 / 3`)** | **Tier 3** | `[Tier _]` | `[Tier _]` | `[Tier _]` |
| **Observed Red-Flag Disqualifiers** | `None` | `[Notes]` | `[Notes]` | `[Notes]` |

---

## 6. Section 4: Mandatory Written Vendor Technical & Validation Attestation

Require signed written responses from each finalist's Head of Engineering / Solutions Architecture and Head of Quality prior to commercial negotiation:

| # | Mandatory Verification Question | Vendor A Answer & Contractual Evidence | Vendor B Answer & Contractual Evidence | Vendor C Answer & Contractual Evidence |
|---|---|---|---|---|
| 1 | **Single Transactional Database vs Connectors:** List every module (eQMS, eBR, eDHR, LIMS, ELN, CMMS, LMS, VLMS) running natively in one transactional database vs synced via API/ETL connectors. | `[Answer + Arch Diagram]` | `[Answer + Arch Diagram]` | `[Answer + Arch Diagram]` |
| 2 | **Post-Go-Live CSA Re-Validation Burden:** When our QA team edits one batch step, IPC limit, or approval workflow after go-live, what exact validation evidence is generated automatically vs manually? | `[Answer + Hours Est]` | `[Answer + Hours Est]` | `[Answer + Hours Est]` |
| 3 | **Vendor SaaS Release Cadence & Validation Package:** How often are production upgrades deployed, how much advance notice is provided in sandbox, and do we receive automated vendor test evidence (`Annex 11 §3`/`§4`)? | `[Answer + SLA]` | `[Answer + SLA]` | `[Answer + SLA]` |
| 4 | **AI Permission & Sign-Off Isolation:** Will you provide written architecture documentation and audit logs proving AI services have read/draft scope only and cannot execute Part 11 / Annex 11 `§15` release endpoints? | `[Yes/No + Proof]` | `[Yes/No + Proof]` | `[Yes/No + Proof]` |
| 5 | **AI Model Pinning & Change Notification:** Are production AI model snapshots version-pinned with advance written change notification (`ISO 13485 7.4.2` / `Draft Annex 22`) before any model upgrade? | `[Yes/No + QAG Clause]` | `[Yes/No + QAG Clause]` | `[Yes/No + QAG Clause]` |
| 6 | **Data Residency & Zero-Training Guarantee:** In which cloud regions are GxP records stored and processed for AI inference, which sub-processors handle payloads, and does the MSA/DPA guarantee zero data retention for model training? | `[Region + DPA Ref]` | `[Region + DPA Ref]` | `[Region + DPA Ref]` |
| 7 | **Written Quality Agreement & Audit Rights (`ISO 13485 4.1.5`):** Will you execute a GxP Quality Agreement granting remote/on-site QMS audit rights and `<= 24h` notification of data-integrity or security incidents? | `[Yes/No + QAG Template]` | `[Yes/No + QAG Template]` | `[Yes/No + QAG Template]` |
| 8 | **21 CFR Part 11 / Annex 11 Audit-Trail Immutability:** Can any vendor support engineer or tenant Super Admin disable, modify, or delete audit-trail entries? How are audit trails reviewed prior to batch release? | `[Answer]` | `[Answer]` | `[Answer]` |
| 9 | **Self-Service Exit & Inspection Export (`Annex 11 §17`):** Upon contract termination or FDA/EMA inspection, can we export 100% of records, attachments, electronic signatures, and audit trails in open formats (`PDF + JSON/CSV`) with zero vendor services fees? | `[Yes/No + MSA Clause]` | `[Yes/No + MSA Clause]` | `[Yes/No + MSA Clause]` |
| 10 | **Total 3-Year TCO Transparency:** Provide all-in 3-year costs covering licenses, implementation, validation/CSV services, integrations, sandbox environments, and annual renewal uplift caps. | `[3-Yr TCO Breakdown]` | `[3-Yr TCO Breakdown]` | `[3-Yr TCO Breakdown]` |

---

## 7. Section 5: 5-Day Redacted-Record Pilot Protocol & Final Sign-Off

Before signing any multi-year contract with the top finalist(s), validate live demo claims on **3 to 5 of your own redacted historical records** under mutual NDA:

| Pilot Day | Milestone & Deliverable | Objective Acceptance Gate |
|---|---|---|
| **Day 1** | Mutual NDA executed; buyer supplies 3 to 5 redacted historical eBRs/eDHRs, LIMS CoAs, and linked deviations/calibrations (retaining buyer's internal QA finding list privately). | Zero PHI/unredacted proprietary secrets outside NDA scope; data loaded cleanly into isolated tenant. |
| **Day 2-3** | Configure target workflow / review-by-exception rules in vendor sandbox; verify Part 11 RBAC, audit trails, and change-set isolation live. | Site QA confirms configuration completed without custom engineering code (`GAMP Cat 4`). |
| **Day 4** | Execute live pre-release review, blast-radius trace, and audit-package export on the redacted records; run RBAC negative tests (`T4`, `T6`, `T7`). | Vendor outputs compared blind against buyer's known historical QA findings. |
| **Day 5** | Joint Executive Readout: compare precision, recall, live citation fidelity, review time saved, and export readability directly with QA & Engineering leads. | Written pilot pass/fail decision recorded below before commercial signature. |

### Final Evaluation Committee Sign-Off

| Role | Printed Name | Signature / Approval ID | Recommended Vendor & Conditions | Date (UTC) |
|---|---|---|---|---|
| VP / Director of Quality Assurance | `______________________` | `______________________` | `[Vendor / Pilot Conditions]` | `YYYY-MM-DD` |
| CSV / CSA Validation Lead | `______________________` | `______________________` | `[Tier / Hard Gates Verified]` | `YYYY-MM-DD` |
| Manufacturing / QC Lab Lead | `______________________` | `______________________` | `[Operational Usability Sign-Off]` | `YYYY-MM-DD` |
| CFO / Procurement Lead | `______________________` | `______________________` | `[Commercial & Exit Terms Approved]` | `YYYY-MM-DD` |
