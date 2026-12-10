# Kyro — Global Biologics Post-Approval Variation Classifier

**Kyro** is an open-source regulatory intelligence and post-approval variation classification tool built for biologics and biosimilars. It combines structured deterministic regulatory taxonomy logic with AI-assisted verification to evaluate Chemistry, Manufacturing, and Controls (CMC), quality, administrative, and labeling changes across major global health authorities.

---

## Key Capabilities

* **Multi-Agency Classification:** Evaluates proposed post-approval changes across **CDSCO** (India), **EMA** (European Union), **USFDA** (United States), and **TGA** (Australia) variation frameworks.
* **Interactive Condition Guardrails:** Surfaces agency-specific binary condition switches—including EMA Type IA/IB/II condition checks, ICH Q5E analytical comparability triggers, and Post-Approval Change Management Protocol (PACMP) evaluations—to prevent misclassification.
* **Hybrid Verification Architecture:** Pairs deterministic rule-based taxonomy evaluation (with offline fallback) alongside Gemini AI-powered regulatory rationale generation.
* **Taxonomy Browser & Quick Scenarios:** Includes a searchable 98-rule regulatory taxonomy browser and pre-built biologics scenarios (e.g., New Master Cell Bank, Protein A Resin & Viral Filter updates, Immunochemical QC Release Lab additions).
* **Automated Submission Cover Letter Drafting:** Generates structured regulatory justifications and draft cover letters tailored to the classified pathway.

---

## Tech Stack

* **Frontend:** React, TypeScript, Vite
* **Backend:** Node.js, Express (`server.ts`)
* **AI & Logic Engine:** Hybrid deterministic regulatory rule engine + Google Gemini API (`@google/genai`)

---

## Local Setup & Installation

### 1. Clone the repository
```bash
git clone [https://github.com/roshannarayan1897-arch/Kyro.git](https://github.com/roshannarayan1897-arch/Kyro.git)
cd Kyro
