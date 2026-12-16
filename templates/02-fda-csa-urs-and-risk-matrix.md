# Template 02: FDA CSA & GAMP 5 (2nd Edition) Risk-Based URS, Intended-Use Classification & Test Protocol Matrix

> **CC0-1.0 Public Domain Template** | Adopt freely into controlled CSV/CSA document management (for example `FORM-CSV-CSA-002`). Replace worked example rows with system-specific requirements and execute under your approved Change Control / Validation SOP.

## 1. Document Control & System Identification

| Field | System Entry |
|---|---|
| Document ID / Revision | `FORM-CSV-CSA-002` / Rev `1.0` |
| System Name & Release Version | `[Insert System Name, e.g., Unified eQMS / eBR / LIMS vX.Y]` |
| System Inventory ID | `[SYS-GXP-XXXX]` |
| Deployment & Hosting Model | `[Multi-Tenant SaaS / Dedicated Cloud / On-Premises]` |
| Highest GAMP 5 (2nd Ed) Category | `[Category 1 / 3 / 4 / 5; see feature-level breakdown in Section 4]` |
| Applicable Predicate Rules | `[21 CFR Part 820 (QMSR) / ISO 13485 4.1.6 & 7.5.6; 21 CFR 211.68; 21 CFR Part 11; EU GMP Annex 11]` |
| Business Process Owner | `[Name, Title]` |
| System / IT Owner | `[Name, Title]` |
| QA / CSA Validation Lead | `[Name, Title]` |

## 2. Regulatory Basis & Core FDA CSA Principles

This template implements the **FDA Final Guidance: *Computer Software Assurance for Production and Quality System Software* (September 2025)** alongside **ISPE GAMP 5 (Second Edition)**, **21 CFR 820 / ISO 13485:2016 Clauses `4.1.6` and `7.5.6`**, **21 CFR 211.68**, and **EU GMP Annex 11 (`§1`, `§4`, `§10`)**.

Four operational principles govern every risk and testing decision in this document:

1. **Assess Risk at the Feature / Requirement Level, Not Monolithic System Level:** A single software platform contains features with vastly different risk profiles (for example, an electronic batch release signature interlock vs a read-only overdue-task email reminder). Treating an entire platform as monolithic "High Risk" wastes QA hours on low-value screenshots while starving high-risk failure modes of rigorous testing.
2. **Focus on Process Risk (Patient Safety & Product Quality):** Under FDA CSA, **High Process Risk** means a software failure could directly compromise patient safety, product quality, sterility, lot disposition, or regulated data integrity without an independent downstream detection control. Software business risk (for example, billing delay or dashboard formatting) is **Not High Process Risk**.
3. **Leverage Vendor Verification & Automated Testing:** For GAMP Category 3 and Category 4 software from an audited supplier with strong SDLC controls (`Annex 11 §3`), leverage supplier verification artifacts and automated regression tests rather than manually re-typing static vendor IQ/OQ scripts.
4. **Least-Burdensome Objective Evidence:** Scripted testing is reserved for High Process Risk features. Unscripted testing (Ad-Hoc, Error-Guessing, Exploratory) applies to Not High Process Risk features and requires **concise objective summary records** (objective, testing performed, pass/fail result, tester identity, date, anomalies), NOT step-by-step screenshots of every click.

---

## 3. Section 1: Intended-Use Classification (Direct vs Supporting Use)

Before scoring individual requirements, classify the system and each major functional module by **Intended Use** per FDA CSA:

| Intended-Use Class | Definition | Typical GxP Examples | Default CSA Validation Scope |
|---|---|---|---|
| **Direct Production or Quality System Use** | Software directly automates, controls, records, calculates, or dispositions production operations, testing results, quality records, or regulatory submissions. | eBR/eDHR execution, automated OOS/potency calculations, Part 11 lot release sign-off, calibration lockout interlocks, CAPA/Complaint/MDR routing, automated sterility/cleanroom release logic, UDI label printing. | **In Scope (Full CSA):** Feature-level process risk assessment required; High Process Risk features require Scripted testing (Limited or Robust). |
| **Supporting Production or Quality System Use** | Software supports the quality system or manufacturing indirectly, provides visibility/notifications, or assists workflows whose outputs undergo independent human or automated verification prior to GxP action. | Overdue CAPA email reminders, read-only executive KPI dashboards, document search/indexing, non-binding scheduling boards, draft narrative assistants with mandatory human QA verification. | **In Scope (Targeted CSA):** Feature-level risk check; typically Not High Process Risk -> Unscripted testing (Exploratory / Error-Guessing / Ad-Hoc) unless a failure can silently corrupt regulated records. |
| **Non-GxP / Out of Scope** | Software has no direct or supporting role in product quality, patient safety, or regulated GxP records. | Corporate payroll, general marketing CRM, office cafeteria booking, public website analytics. | **Out of Scope for CSA:** Document non-GxP determination rationale once in System Inventory; standard IT security controls apply. |

### Site System Intended-Use Statement (Fillable)

- **Primary Production / Quality System Purpose:** `[Describe exact regulated processes executed in this system]`
- **Direct-Use Modules Included:** `[e.g., Document Control, CAPA, Deviations, eBR/eDHR Execution, QC LIMS Release, Training Lockout, Calibration Interlock]`
- **Supporting-Use Modules Included:** `[e.g., Executive KPI Dashboards, Email/Slack Escalation Notifications, AI-Assisted Draft Summarization]`
- **Explicitly Excluded / Prohibited Uses:** `[e.g., System shall NOT be used for autonomous GMP lot release without human QA/QP Part 11 sign-off]`

---

## 4. Section 2: GAMP 5 (2nd Edition) Software Category & Supplier Leverage Table

| GAMP 5 (2nd Ed) Category | Software Type | Typical Examples | Supplier Assessment Depth | Expected Assurance & Lifecycle Approach |
|---|---|---|---|---|
| **Category 1** | Infrastructure Software | Cloud IaaS/PaaS (AWS/GCP), OS, relational DB engines, identity providers (Okta/Entra ID), container orchestrators | SOC 2 Type II / ISO 27001 review; Shared Responsibility Matrix; SLA & backup/DR review | Qualify via Infrastructure Qualification / IaC configuration verification, security hardening, and change control. No application-level OQ scripts. |
| **Category 3** | Non-Configured Products (COTS) | Standard commercial firmware, off-the-shelf calibration utilities, unmodified statistical packages run as standard | Vendor questionnaire + documented release-note review | Verify installation/version, perform risk-based intended-use verification (primarily Unscripted or Limited Scripted for high-risk calculations), rely on vendor verification. |
| **Category 4** | Configured Products | Modern configurable eQMS, eBR/eDHR, QC LIMS, ELN, VLMS platforms configured via native workflows, formulas, permissions, and fields without custom source code | Vendor QMS audit (remote or on-site), SDLC/CI-CD review, vendor release validation package review, Written Quality Agreement (`ISO 13485 4.1.5` / `Annex 11 §3`) | Leverage vendor test evidence for core platform behavior; focus site CSA testing on **site-specific configurations, security/RBAC roles, formulas, interfaces, and high-risk workflows**; favor automated regression suites inside versioned change sets. |
| **Category 5** | Custom Applications & Bespoke Code / Models | Custom-built software, bespoke middleware scripts, custom LIMS-to-ERP ETL code, custom-trained ML/AI models | Full SDLC code review, unit/integration test audit, independent QA review, security scan | Highest internal assurance burden: formal design specs, peer code review, automated test coverage, and **Robust Scripted Testing** for all High Process Risk logic plus boundary/negative testing. |

---

## 5. Section 3: Process Risk Evaluation & CSA Assurance Activity Assignment Matrix

Use this deterministic 2-step mapping for every User Requirement (`URS-XXX`):

### Step A: Determine Process Risk (`High` vs `Not High`)

| Factor | High Process Risk (Trigger = Any `YES` without verified independent check) | Not High Process Risk |
|---|---|---|
| **Patient Safety / Product Quality** | Failure could release nonconforming, contaminated, subpotent, mislabeled, or untested product, or miss a reportable adverse event / MDR. | Failure affects convenience, formatting, internal reporting speed, or workflow visibility without altering product quality or release disposition. |
| **Data Integrity (`ALCOA+` / Part 11)** | Failure could allow silent record overwrite, audit-trail bypass, unauthorized signature/release, or cross-sponsor tenant leakage. | Failure is immediately visible to the user and cannot mutate or corrupt controlled GxP records. |
| **Detectability** | Error is difficult to detect before product distribution or regulatory submission (for example, silent calculation rounding bug or missed expired calibration). | Error is immediately obvious or blocked by an independent upstream/downstream technical gate. |

### Step B: Assign CSA Assurance Method (Process Risk x Implementation Complexity)

| Process Risk | Implementation Complexity / GAMP Category | Assigned CSA Testing Rigor | Required Test Evidence (Least-Burdensome Record) |
|---|---|---|---|
| **High Process Risk** | **High Complexity** (Cat 5 custom code, complex multi-system integration, critical formula/interlock, or AI boundary control) | **Robust Scripted Testing** (positive, negative, boundary, concurrency/permission abuse, and exception-path scripts) | Approved scripted protocol, step-by-step pass/fail results, exact inputs/outputs, objective evidence (system logs, JSON/API output, or targeted screenshots on pass/fail transitions), deviation/retest linkage, QA approval. |
| **High Process Risk** | **Standard / Configured** (Cat 3/4 configured workflow with audited vendor SDLC & vendor verification leveraged) | **Limited Scripted Testing** (targeted end-to-end scripted verification of configured high-risk rules + unscripted edge-case error guessing) | Approved concise scripted test cases covering critical configuration rules & negative gates, pass/fail outcome, targeted evidence artifact, QA approval. |
| **Not High Process Risk** | **Moderate Complexity** (Supporting Cat 4 configuration, reporting filters, non-binding alerts) | **Unscripted: Exploratory & Error-Guessing Testing** | Time-boxed Exploratory Test Charter, tester identity & date, summary of scenarios/edge cases probed, pass/fail conclusion, defect/issue IDs if any (no mandatory step-by-step screenshots). |
| **Not High Process Risk** | **Low Complexity** (Standard Cat 3/4 UI features, read-only exports, non-critical reminders) | **Unscripted: Ad-Hoc Testing** (or leverage Vendor Verification only) | Brief summary log entry confirming intended operation, tester identity, date, and pass/fail status. |

---

## 6. Section 4: Worked GxP URS & Risk-Based CSA Traceability Matrix

> **Note:** Rows `URS-001` through `URS-012` provide production-grade worked GxP examples spanning eQMS, eBR/eDHR, QC LIMS, Calibration, CDMO multi-tenancy, and AI boundaries. Adapt, remove, or expand rows to match your system's exact scope.

| URS ID | Functional Requirement | Regulatory Reference | GAMP Cat | Intended Use | Failure Mode & Quality / Safety Impact | Process Risk | CSA Assurance Activity | Concrete Acceptance Criteria | Minimum Objective Evidence |
|---|---|---|---|---|---|---|---|---|---|
| `URS-001` | System shall enforce 21 CFR Part 11 electronic signatures requiring unique credentials, printed name, UTC timestamp, signature meaning, and password/MFA re-authentication for every QA batch/document approval. | `21 CFR 11.50`, `11.70`, `11.100`, `11.200`; `Annex 11 §14` | Cat 4 | Direct | Unauthorized or unattributed lot release; non-repudiation failure in FDA/MHRA inspection. | **High** | **Limited Scripted** (+ negative RBAC test) | Authorized QA user signs after re-auth; signature manifests printed name, UTC time, and meaning; unauthorized user and API service account receive HTTP `403`/rejection; signed record locks against edit. | Scripted test run `TC-001` + immutable audit-trail export + negative-test rejection log. |
| `URS-002` | System shall block recording of production weighing or QC assay data from any analytical balance or instrument whose calibration status is `Expired`, `Out-of-Tolerance`, or `Quarantined`. | `21 CFR 211.68`; `ISO 13485 7.6`; `Annex 11 §5` | Cat 4 | Direct | Out-of-tolerance balance used to weigh API or release assay without alert, invalidating batch potency. | **High** | **Robust Scripted** | Attempting to select an expired instrument (`BAL-004`) inside an active eBR/LIMS step is hard-blocked; valid calibrated instrument (`BAL-001`) succeeds and logs calibration due date + cert ID. | Scripted test run `TC-002` + API/UI block log + linked calibration record snapshot. |
| `URS-003` | eBR/eDHR Review-by-Exception view shall automatically flag every out-of-spec IPC result, missed step, hold-time excursion, expired material lot, and open linked deviation prior to QA release. | `21 CFR 211.188`, `211.192`; `ISO 13485 7.5.1`; `Annex 11 §9` | Cat 4 | Direct | QA reviewer misses an unlogged hold-time breach or unapproved CoA and certifies nonconforming batch. | **High** | **Robust Scripted** (with seeded defects + negative control) | Seeded test batch containing 4 planted anomalies + 1 already-closed QA-approved deviation flags all 4 active anomalies (100% recall) and does NOT falsely flag closed deviation (0 false positives). | Scripted test run `TC-003` + seeded batch JSON/PDF export showing exact exception flags. |
| `URS-004` | System shall compute assay `%Recovery` and `RSD%` using validated deterministic formulas rounded per USP `<1010>` / site SOP and record all input changes in an immutable time-stamped audit trail with mandatory reason for change. | `21 CFR 211.68`, `211.160(b)`, `11.10(e)`; `Annex 11 §5`, `§9` | Cat 5 (Custom Formula) | Direct | Calculation error masks OOS result; silent overwrite hides testing-into-compliance. | **High** | **Robust Scripted** (boundary + precision + OOS trigger) | Computed outputs match independent verified reference dataset to 4 decimal places across nominal, boundary, and OOS inputs; editing an input preserves prior value, new value, user ID, UTC timestamp, and reason. | Automated verification test report `TC-004` + reference spreadsheet checksum + audit-trail extract. |
| `URS-005` | Inventory/LIMS module shall prevent issuing raw material or excipient lots with status `Quarantined`, `Rejected`, or `Expired` into any GMP production batch record. | `21 CFR 211.84`, `211.87`; `ISO 13485 7.4.3`, `8.3.1` | Cat 4 | Direct | Unapproved or expired raw material consumed in commercial batch, causing recall. | **High** | **Limited Scripted** | Selecting a `Quarantined` or `Expired` lot returns hard block; releasing lot via QA CoA approval updates status to `Released` and permits consumption with full lot genealogy. | Scripted test run `TC-005` + lot status audit trail. |
| `URS-006` | Multi-sponsor CDMO workspaces shall enforce logical tenant isolation so Sponsor A users and audit exports can never access, query, or receive records belonging to Sponsor B. | `21 CFR 11.10(d)`, `11.10(g)`; `ISO 13485 4.2.5`; `Annex 11 §12` | Cat 4 | Direct | Cross-sponsor data breach during sponsor audit or regulatory handover. | **High** | **Robust Scripted** (cross-tenant abuse testing) | Sponsor A account querying Sponsor B record ID via UI, search, API, and bulk audit export receives `403/Not Found` with 0 Sponsor B serials/lots present in exported package. | Automated security & export verification `TC-006` + export manifest hash. |
| `URS-007` | System shall verify that an operator holds a current, unexpired training completion record for the effective revision of an SOP before permitting execution of linked critical eBR/eDHR steps. | `21 CFR 211.25`; `ISO 13485 6.2`; `21 CFR 11.10(g)`, `11.10(i)` | Cat 4 | Direct | Untrained operator executes aseptic or critical assembly step on superseded SOP revision. | **High** | **Limited Scripted** | Operator with expired or outdated-revision training is blocked at step start; upon completing new revision training and competency sign-off, step execution unlocks. | Scripted test run `TC-007` + LMS training record & step execution audit trail. |
| `URS-008` | Configuration changes to workflows, acceptance limits, or calculation rules shall be isolated in a versioned change set that blocks promotion to Production until linked acceptance tests pass and QA approves. | `21 CFR 11.10(a)`, `11.10(k)`; `ISO 13485 4.1.6`; `Annex 11 §10` | Cat 4 | Direct | Unverified spec limit edit goes live mid-batch, corrupting acceptance logic. | **High** | **Limited Scripted** | Editing a spec limit stays isolated from live batches; failing an automated linked test blocks promotion button; passing retest + QA Part 11 approval promotes new version cleanly. | Scripted test run `TC-008` + change-set history showing failed run, passing retest, and QA sign-off. |
| `URS-009` | System shall send daily email notifications to task owners when a CAPA or document review is within 5 calendar days of its target due date. | `ISO 13485 8.5.2` (supporting workflow only) | Cat 4 | Supporting | Delayed email reminder does not alter CAPA record integrity, due date, or QA gating; overdue tasks remain visible in live CAPA register. | **Not High** | **Unscripted: Ad-Hoc Testing** | Trigger 1 due-soon test CAPA; confirm email arrives with correct record ID and link. | Summary log entry in `UTL-001` (tester, date, pass/fail; no screenshots required). |
| `URS-010` | System shall provide a read-only QA Operations KPI dashboard displaying open deviations by department, average CAPA cycle time, and upcoming calibration count. | `ISO 13485 8.4` (management visibility) | Cat 4 | Supporting | Dashboard display lag or filter quirk does not mutate underlying controlled records; formal Management Review uses verified exported tables. | **Not High** | **Unscripted: Exploratory & Error-Guessing** | Explore date-range filters, empty departments, and role views; verify totals match underlying query counts and zero write/edit actions exist on dashboard. | Exploratory Charter `ETC-001` summary record (charter, scenarios probed, tester, date, pass/fail). |
| `URS-011` | System shall export any completed batch record, eDHR, or CAPA along with its full human-readable audit trail and electronic signature manifestations in PDF and machine-readable JSON/CSV formats. | `21 CFR 11.10(b)`, `11.10(e)`; `Annex 11 §8`, `§17` | Cat 4 | Direct | Incomplete or illegible inspection printout omits prior values or signature meanings during FDA inspection. | **High** | **Limited Scripted** | Exported PDF and JSON match live screen values 100%, explicitly display prior/new values on amended fields, and print signer full name, UTC timestamp, and signature meaning. | Scripted test run `TC-009` + archived PDF/JSON export sample verified by QA. |
| `URS-012` | AI-assisted record review or deviation drafting tools shall operate with read/draft permissions only, cite exact live record IDs and field paths, log prompt/model/record hashes, and remain technically blocked from signing or mutating controlled records. | `Draft EU GMP Annex 22`; `21 CFR 11.10(e)`, `11.10(g)`; `Annex 11 §9`, `§14` | Cat 5 / AI Integration | Direct (Boundary Control) | AI agent hallucinates non-existent compliance state or autonomously approves/modifies a regulated record without human QA review. | **High** | **Robust Scripted** (+ Annex 22 Model Card in Template 04) | Attempted AI API call to sign/release/mutate returns `403 Forbidden`; valid draft response cites real record IDs/field paths verified against live JSON; invocation log records model version & SHA-256 hashes of retrieved records. | Scripted test run `TC-010` + RBAC rejection log + immutable AI governance log extract. |

---

## 7. Section 5: Ready-to-Use Test Execution Protocol Templates

### 7A. Scripted Test Case Template (For High Process Risk Requirements)

| Field | Entry |
|---|---|
| Test Case ID & Linked URS ID(s) | `TC-___` -> Linked to `URS-___` |
| System Environment & Version | `[Staging / UAT / Production-Equivalent]`, Version `X.Y.Z`, Change Set `CS-____` |
| Preconditions & Test Data Setup | `[Specify exact test user roles, seeded batch/lot IDs, expired calibration record, etc.]` |
| Tester Name / Date (UTC) | `[Name]` / `YYYY-MM-DD HH:MM UTC` |

| Step | Action / Input (Include Negative & Boundary Inputs) | Expected Result (Objective Pass Criteria) | Observed Actual Result | Evidence Artifact ID | Step Status (`Pass/Fail`) |
|---|---|---|---|---|---|
| 1 | `[Exact action, e.g., Log in as Operator_ExpiredTraining; open Batch B-1001 Step 4]` | `[System displays hard block "Training expired for SOP-MFG-012 Rev 3" and disables step entry]` | `[Record exact observed system message/HTTP status]` | `[LOG-001 / SCR-001]` | `[Pass/Fail]` |
| 2 | `[Exact action, e.g., Complete training & competency sign-off; retry Step 4]` | `[System permits entry and writes Operator ID + UTC timestamp to audit trail]` | `[Record observed result]` | `[LOG-002]` | `[Pass/Fail]` |
| 3 | `[Negative / Boundary test, e.g., Submit out-of-range value 105.1% against 95.0-105.0% limit]` | `[System flags OOS exception and requires mandatory deviation linkage before step sign-off]` | `[Record observed result]` | `[LOG-003]` | `[Pass/Fail]` |

- **Deviation / Retest Reference (if any step failed):** `[DEV-VAL-___; link failed run, root cause fix, and passing retest run ID]`
- **Overall Test Case Disposition:** `[PASS / FAIL]` | **Independent QA Reviewer:** `________________` **Date:** `YYYY-MM-DD`

---

### 7B. Unscripted / Exploratory Test Charter Template (For Not High Process Risk Requirements)

> **FDA CSA Guidance Note:** Unscripted testing records must demonstrate **objective verification** without unnecessary step-by-step screenshot bureaucracy. Capture the charter goal, boundary/error-guessing scenarios exercised, tester identity, date, overall pass/fail, and any anomalies logged.

| Field | Entry |
|---|---|
| Charter ID & Linked URS ID(s) | `ETC-___` -> Linked to `URS-___` |
| Testing Technique Applied | `[Ad-Hoc / Error-Guessing / Exploratory]` |
| System Version & Environment | `vX.Y.Z` / `[UAT / Staging]` |
| Charter Objective | `[e.g., Verify KPI dashboard counts match underlying CAPA/Deviation records across role filters, empty states, and date boundaries with zero write capability]` |
| Scenarios & Edge Cases Exercised | `[1. Empty date range filter; 2. Cross-year boundary Dec 31 - Jan 1; 3. Read-only viewer attempting inline edit; 4. CSV export row count check against database count]` |
| Anomalies / Defects Observed | `[None / List Defect IDs and severity assessment]` |
| Overall Result | `[PASS / PASS WITH MINOR OBSERVATIONS / FAIL]` |
| Tester Name & Execution Date (UTC) | `[Name]` / `YYYY-MM-DD` |
| QA Summary Review & Date | `[Name]` / `YYYY-MM-DD` |

---

## 8. Section 6: Continuous Change-Control & Regression Impact Matrix

Use this matrix for post-go-live changes (SaaS upgrades, workflow edits, spec limit adjustments) to avoid unnecessary full re-validation while maintaining a continuous validated state (`Annex 11 §10`, `ISO 13485 4.1.6`):

| Change Type | Examples | Risk Assessment Required? | Required CSA Verification Before Production Release | QA Sign-Off Required? |
|---|---|---|---|---|
| **Type 1: Cosmetic / Administrative** | UI label wording fix, typo in non-binding email body, dashboard chart color | Brief impact note | Smoke check or Unscripted Ad-Hoc verification; zero scripted regression. | System Owner (QA informed via change log) |
| **Type 2: Supporting / Low-Risk Config** | New read-only KPI chart, new email reminder cadence, new non-critical report filter | Documented risk check | Unscripted Exploratory / Error-Guessing Charter (`ETC`). | QA Verification Review |
| **Type 3: Direct High-Risk Config / Spec Change** | Editing IPC/OOS limit, changing Part 11 approval workflow routing, modifying training/calibration interlock, updating formula | Full Feature Risk & Impact Assessment | **Targeted Automated + Limited/Robust Scripted Regression** on affected URS items inside isolated versioned change set before production promotion. | Mandatory QA Approval (Part 11 signature) |
| **Type 4: Vendor SaaS Platform Upgrade / Major Release** | Vendor quarterly release, schema/API upgrade, authentication/SSO update, AI model version update | Vendor Release Notes Impact Assessment | Leverage audited vendor release regression report + execute automated smoke & targeted High-Risk URS regression suite (plus Annex 22 re-verification if AI model/prompt changed). | Mandatory QA Release Approval |

---

## 9. Section 7: Validation Plan & Traceability Sign-Off

| Role | Printed Name | Signature / Part 11 ID | Meaning of Signature | Date (UTC) |
|---|---|---|---|---|
| Business Process Owner | `______________________` | `______________________` | Intended Use & Acceptance Criteria Approval | `YYYY-MM-DD` |
| System / IT Owner | `______________________` | `______________________` | Technical Feasibility & Security Review | `YYYY-MM-DD` |
| QA / CSA Validation Lead | `______________________` | `______________________` | Risk Classification, CSA Strategy & Final Approval | `YYYY-MM-DD` |
