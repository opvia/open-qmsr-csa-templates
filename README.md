# Open FDA QMSR, 21 CFR Part 11, FDA CSA & Draft EU GMP Annex 22 Validation Templates

[![License: CC0-1.0](https://img.shields.io/badge/License-CC0_1.0-lightgrey.svg)](LICENSE)
[![Validate Templates](https://github.com/opvia/open-qmsr-csa-templates/actions/workflows/validate.yml/badge.svg)](https://github.com/opvia/open-qmsr-csa-templates/actions/workflows/validate.yml)
[![Release: v2027.1](https://img.shields.io/badge/Release-v2027.1-blue.svg)](https://github.com/opvia/open-qmsr-csa-templates/releases/tag/v2027.1)

Free, public-domain (**CC0-1.0**) audit and validation templates for medical device, pharmaceutical, biotechnology, and CDMO Quality Assurance (QA), Computer System Validation / Computer Software Assurance (CSV/CSA), and Regulatory Affairs teams. Copy, fork, rebrand, or import any document directly into your controlled Quality Management System (QMS) with zero attribution requirements or licensing restrictions.

## Template Pack Contents

| # | Template | Primary Regulatory & Guidance Frameworks | Intended Operational & Audit Use |
|---|---|---|---|
| 01 | [`templates/01-fda-qmsr-iso13485-gap-assessment.md`](templates/01-fda-qmsr-iso13485-gap-assessment.md) | 21 CFR Part 820 (QMSR), ISO 13485:2016, ISO 14971:2019, 21 CFR 803 & 806 | Clause-by-clause QMSR vs legacy QSR gap assessment, newly inspectable record scrub (Internal Audits 8.2.4, Management Review 5.6, Supplier Audits 7.4.1), and CAPA remediation plan. |
| 02 | [`templates/02-fda-csa-urs-and-risk-matrix.md`](templates/02-fda-csa-urs-and-risk-matrix.md) | FDA Final Guidance on CSA, ISPE GAMP 5 (2nd Ed), 21 CFR 820 / ISO 13485 4.1.6, 21 CFR 211.68 | Feature-level Direct vs Supporting Intended Use classification, GAMP 5 category mapping, Process Risk to Scripted vs Unscripted/Ad-Hoc testing assignment, worked GxP URS traceability matrix, and test execution protocols. |
| 03 | [`templates/03-21-cfr-part-11-and-eu-annex-11-assessment.md`](templates/03-21-cfr-part-11-and-eu-annex-11-assessment.md) | 21 CFR Part 11 (`11.10(a)` to `11.300`), EU GMP Annex 11 (`§1` to `§17`), ALCOA+ Data Integrity | Clause-by-clause technical and procedural control assessment with vendor vs site ownership, verification evidence requirements, audit-trail review cadence, and sign-off records. |
| 04 | [`templates/04-eu-gmp-annex-22-ai-governance-model-card.md`](templates/04-eu-gmp-annex-22-ai-governance-model-card.md) | Draft EU GMP Annex 22, EU GMP Annex 11, FDA Jan 2025 7-Step AI Credibility Framework | AI Context-of-Use and prohibited boundary assessment, Static vs Dynamic model classification, Independent Test Dataset separation record, Human-in-the-Loop QA/QP disposition matrix, and production Input-Drift monitoring log. |
| 05 | [`templates/05-gxp-vendor-live-demo-scorecard.md`](templates/05-gxp-vendor-live-demo-scorecard.md) | 21 CFR Part 11, 21 CFR 211.68 & 211.192, QMSR / ISO 13485, FDA CSA, EU Annex 11 & Draft Annex 22 | Ready-to-run 7-test live software demo scorecard with 5 hard compliance gates, written technical attestation questionnaire, and 5-day redacted-record pilot protocol linked to `opvia/ai-native-gxp-benchmark`. |

## Why These Templates Exist: Verified 2026 Enforcement Context

Each template prioritizes the clauses and operational failure modes driving active US FDA, EMA EudraGMDP, and UK MHRA enforcement findings documented in the [2026-2027 State of FDA & EU GxP Compliance and AI](https://seal.run/reports/state-of-gxp-2026) benchmark report (compiled from open CC0 regulatory snapshots in [`opvia/fda-gxp-datasets`](https://github.com/opvia/fda-gxp-datasets)):

- **FY2026 FDA QMSR Inspections (effective 2 February 2026):** FDA logged **1,237** ISO 13485:2016 citations across **596** inspections, led by **Clause 7.1** (Product realization risk management: **132** citations), **Clause 8.5.2** (Corrective action: **113** citations), **Clause 8.2.2** (Complaint handling: **106** citations), **Clause 7.4.1** (Purchasing controls: **84** citations), and **Clause 7.5.6** (Process validation: **66** citations). Removing the legacy 21 CFR 820.180(c) inspection exception produced immediate citations on newly inspectable **Internal Audits (Clause 8.2.4: 36 citations)** and **Management Review (Clauses 5.6.1 & 5.6.2: 32 combined citations)**.
- **FDA Complete Response Letters ([471 NDA & BLA letters](https://seal.run/reports/fda-crl-analysis-2026)):** **74.1%** (349 of 471) cite operational Facility GMP Inspections, Product Quality (CMC), or Sterility deficiencies, and **50.1%** (236 of 471) carry zero clinical rejection headings. Across multi-CRL applications, the median delay between consecutive CRLs is **430 calendar days**.
- **FDA 510(k) Clearance Times ([9,485 clearances, 2024-2026](https://seal.run/reports/fda-510k-clearance-times-2026)):** Across 19 medical device specialty panels, overall median clearance time is **128 calendar days**, paired with the **1,237** FY2026 QMSR Form 483 citations above.
- **EU EudraGMDP & UK MHRA GMP Non-Compliance (89 active NCRs):** Active GMP Statements of Non-Compliance rose **+74%** (+73.7% exact, from 19 issued in 2025 to 33 issued in 2026), with **77.5%** (69 of 89) citing sterility or contamination controls, **74.2%** (66 of 89) citing data integrity or Pharmaceutical Quality System (PQS) breakdowns, and **49.4%** (44 of 89) imposing a Prohibition of Supply.

## How to Use and Validate Locally

1. **Adopt into document control:** Download or fork the repository, assign your site document IDs (for example `SOP-QA-QMSR-001` or `FORM-CSV-002`), and replace worked example rows with site-specific records under your change-control SOP.
2. **Preserve objective evidence links:** Keep every clause row mapped to verifiable system IDs, test run records, SOP numbers, or Part 11 audit trail artifacts rather than narrative claims alone.
3. **Run automated template integrity checks after local edits:**

```bash
node scripts/validate-templates.mjs
```

The zero-dependency validator checks that all five templates are present and complete, verifies required regulatory clauses and structural sections, confirms zero broken internal markdown links, checks markdown table column consistency, and blocks typographic artifacts.

## Related Open Resources, 2027 Reports, and Free QA Tools

- **[`opvia/seal-gxp-mcp`](https://github.com/opvia/seal-gxp-mcp) ([`https://seal.run/mcp`](https://seal.run/mcp)):** Free zero-auth Model Context Protocol (MCP) server (`40 tools`, `v1.17.0`, `11 resources`, Official MCP Registry `io.github.opvia/seal-gxp`) exposing `recommend_gxp_stack`, `lookup_fda_company_dossier`, live regulatory datasets, the 7-test GxP AI architecture rubric, and deterministic bioprocess/AI credibility calculators.
- **[`opvia/ai-native-gxp-benchmark`](https://github.com/opvia/ai-native-gxp-benchmark):** Open Apache-2.0 / CC0 architectural rubric, 3 synthetic GxP fixtures, and automated scoring CLI supporting the 7 live verification tests in Template 05 ([AI-Native GxP Platform Evaluation Guide](https://seal.run/compare/best/ai-native-gxp-platform)).
- **[`opvia/fda-gxp-datasets`](https://github.com/opvia/fda-gxp-datasets):** CC0 CSV and JSON regulatory datasets covering FY2026 QMSR Form 483s, 471 FDA CRLs (live report/MCP), 9,485 510(k)s, 89 EU/UK GMP NCRs, recalls, Warning Letters, Orange/Purple Book, and PMAs.
- **[2027 GxP Software Pricing & Validation Benchmark](https://seal.run/reports/gxp-software-pricing-benchmark-2027) & [2027 GxP AI Agents Benchmark](https://seal.run/reports/gxp-ai-agents-benchmark-2027):** Primary 2027 pricing, validation TCO (73 systems across 8 categories), and AI agent benchmarks.
- **[50 CDMO & Pharma FDA Audit Dossiers](https://seal.run/fda-dossiers) & [Press & Primary Data Room](https://seal.run/press):** Unified supplier audit dossiers and CC0 enforcement briefings alongside the [2026-2027 State of FDA & EU GxP Compliance and AI](https://seal.run/reports/state-of-gxp-2026) report.
- **Free Interactive QA & Procurement Tools:** [GxP Software RFP & URS Builder](https://seal.run/tools/rfp-builder) | [Client-Side SOP, Deviation & CAPA Gap Checker](https://seal.run/tools/sop-checker) | [FDA 483 15-Day Response Deadline Planner](https://seal.run/tools/fda-483-response-deadline) | [GxP Stack ROI Calculator](https://seal.run/tools/gxp-stack-roi-calculator).
- **[Seal Validation (VLMS & CSA)](https://seal.run/validation):** Continuous CSV/CSA workflow management linking requirements, automated tests, manual evidence, and Part 11 approvals.
- **[Seal Partner & QA Consultant Program](https://seal.run/partners):** Program for independent QA/CSV consultancies and implementation partners adopting open CSA and QMSR practices.

## Transparency and Regulatory Disclaimer

This repository is published by **[Seal (Opvia Ltd.)](https://seal.run)** under **CC0-1.0 (Public Domain)** so regulated manufacturers, QA teams, and independent consultancies can reuse, adapt, or redistribute every template on any paper, hybrid, or electronic software stack without restriction.

These templates provide structured starting frameworks aligned with published FDA, ISO, ICH, ISPE GAMP 5, and EU GMP expectations as of December 2026. They do not constitute legal advice and cannot by themselves establish regulatory compliance; each regulated organization remains solely responsible for adapting procedures, executing validation protocols, and maintaining Quality Unit / Qualified Person oversight under applicable predicate rules.
