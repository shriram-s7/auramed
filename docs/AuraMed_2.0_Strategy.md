# AURAMED 2.0 — STRATEGY DOCUMENT
### From "Three ML Models" to a Commercially Meaningful Healthcare Product
**Prepared for: TSM-TECHNOVA 2026 National AI Innovation Challenge — Grand Finale (30 Sept 2026)**

*Evidence marker key used throughout: **[E]** = supported by cited external research · **[A]** = assumption/hypothesis, not yet validated · **[H]** = illustrative/hypothetical number, not a real quote.*

---

## SECTION 1 — Executive Assessment of the Current Project

AuraMed today is a well-engineered **prototype of three independent screening classifiers** (breast/ResNet-50+Random Forest fusion, cervical/ViT-Base, PCOS/ResNet-50) wrapped in a genuinely polished clinical UI (patient sessions, Grad-CAM, disagreement flags, sign-and-lock reporting, audit trail). Engineering quality is real. Commercial productization is not yet present.

Three structural facts about the current build matter more than any UI polish:

1. **The validation is on curated benchmark datasets, not a screening population.** CBIS-DDSM is a *curated, roughly 50/50 abnormal* subset of DDSM **[E]** — it does not reflect the true prevalence distribution of a screening population (real screening cohorts are >90% normal). SIPaKMeD is single-cell, lab-prepared cytology microscopy — not what happens in the field. A 91.7%/100%/100% accuracy on 11+21+14 = 46 hand-picked cases is a training-sanity check, not clinical evidence, and should never be presented to a jury as validated real-world accuracy.
2. **The cervical model is architecturally pointed at the wrong workflow for rural India.** It requires a fixed slide, a stain, a microscope, and a trained cytotechnician — infrastructure most Indian PHCs/rural facilities simply do not have. India's actual national program (NPCDCS) and the WHO/NIH frontier research direction for low-resource cervical screening (**Automated Visual Evaluation**, AVE) both use a **smartphone/camera photo of the cervix after acetic acid**, not lab cytology **[E]**. This is discussed further in Section 5.
3. **The product stops exactly where the real clinical problem begins.** There is no patient recall, no tracking of whether a referred/high-risk patient ever reached a specialist, no facility-level visibility, no low-bandwidth/offline mode, and no image-quality gate before a bad scan reaches an ML model. In India's actual screening programs, this is precisely where care collapses (Section 3).

**Bottom line:** the AI is not the weak point of AuraMed. The *product* around the AI — workflow, quality control, care continuum, deployability, and evidence — is what needs to change, and it can change substantially in the time available if scoped correctly.

---

## SECTION 2 — Why "Three ML Models" Is Not a Commercial Product

A hospital administrator's honest first question is: *"I can already get a mammogram/Pap/USG read by a technician or by a teleradiology partner for ₹200–800. Why do I need this?"* **[E — 5C Network pricing]** The current AuraMed answer — "we predict + show a heatmap" — does not survive that question, for four reasons:

- **No workflow ownership.** A prediction with no linkage to what happens next (referral sent? patient reached? biopsy done? outcome known?) is a lab result, not a clinical workflow product. Hospitals buy workflow, not scores.
- **No proof it works on messy real inputs.** No stated performance on poor-quality/rural-captured images, no image-quality gate, no stated behavior under distribution shift.
- **No integration story.** No PACS/RIS/ABDM story, no offline/store-and-forward mode, no way to plug into an existing (however basic) hospital process.
- **Three unrelated diseases bundled by department, not by workflow.** Breast, cervical, and PCOS share almost no clinical pathway, referral target, or buyer. Bundling them as "women's health" is a *positioning* choice, not an automatic strength (see Section 12 for the verdict).

---

## SECTION 3 — Indian Healthcare Market Problem (Evidence)

| Fact | Evidence |
|---|---|
| ~1 radiologist per 100,000 people in India; ~20,000–22,000 practising nationally for 1.4B people; **70–80% concentrated in Tier-1 metros** | **[E]** RIAI/ICMR figures via 5C Network industry brief (2026); corroborated by multiple independent sources (Indian J Radiol Imaging 2008; Entrepreneur India) |
| Only **1.9%** of Indian women 30–49 have *ever* been screened for cervical cancer nationally (NFHS-5, 2019–21); Tamil Nadu (a relatively strong state programme) still only reaches **9.8%** | **[E]** NFHS-5 via peer-reviewed implementation-science study; corroborated by Lok Sabha unstarred question (2024) citing the same 1.9% figure |
| In a South-Indian rural community screening programme, of 807 women eligible for referral after a positive test, only **74 (9.2%)** ever visited the referral centre | **[E]** Vidhubala et al., *J Epidemiol Glob Health* 2019 (Tirunelveli/Tuticorin, Tamil Nadu, n=2,192) |
| Breast (8.95%) and oral (13.45%) cancer screening uptake among Indian women is also very low | **[E]** NFHS-4 secondary analysis, PMC9094566 |

**Interpretation:** the single largest, most evidence-backed unmet need in Indian cancer screening is not "better AI accuracy" — it is the collapse of the **care continuum** between a positive/uncertain screen and an actual specialist encounter and outcome. No existing AI vendor researched (Niramai, Qure.ai, 5C Network) solves this end-to-end; they solve *detection*, not *continuity of care*.

---

## SECTION 4 — Rural/Small-Hospital Technology Gap

Constraints validated by research and by the master prompt's own list, condensed to the ones with real evidence behind them:

- **Specialist absence, not just shortage.** Karnal district hospital examples (Tribune, 2024–26) show government facilities running *without* a radiologist/radiographer for months at a time — this is not a theoretical constraint, it's routine.
- **Cost sensitivity is extreme and well documented.** Niramai prices rural camp breast screening at **₹100** vs. ₹1,500 urban, explicitly because rural willingness/ability to pay is a different number **[E]**.
- **Connectivity is unreliable enough that vendors design for it by default.** Qure.ai's qXR runs on **offline local devices** specifically for rural TB screening camps with no internet **[E]**.
- **Training burden is a first-order design constraint**, not an afterthought — a study explicitly attributes India's low VIA screening quality to "high training requirements, subjectivity of the test, variable sensitivity, difficulty ensuring quality" **[E]** — this is exactly the kind of subjectivity gap an image-quality/consistency AI layer is suited to close.

---

## SECTION 5 — Foreign Capabilities Relevant But Hard to Access in Small Indian Facilities

| Capability | Where used | Why hard to access in small/rural India | AuraMed opportunity |
|---|---|---|---|
| **AI-assisted double-reading / worklist triage for mammography** (Transpara/MASAI-class systems) | Sweden's national screening programme, EU/US enterprise radiology **[E — Lancet/MASAI 2026]** | Enterprise licensing, requires PACS + double-reading infrastructure most small Indian facilities don't have | A lightweight version of the *triage* value (not full CAD) — flag priority, don't replace reading |
| **Automated Visual Evaluation (AVE)** for cervical precancer from a smartphone cervix photo | WHO/NCI/NIH + Global Health Labs pilots, Zambia (8,204 women), El Salvador trials **[E]** | Still pre-commercial/early-access globally; not deployed in Indian public programme yet | This is the single clearest "foreign frontier research → not yet accessible in India" gap AuraMed could plausibly be early to, and it fits India's *existing* VIA protocol far better than lab cytology does |
| **AI-native teleradiology with sub-30-minute specialist turnaround** | 5C Network (1,500–2,000+ Indian facilities) — but pay-per-scan ₹200–800, aimed at facilities that already have PACS/DICOM and scan volume | Requires DICOM/PACS integration and consistent scan volume; smaller/rural facilities with sporadic volume are a worse commercial fit for existing players | An AuraMed-native "pre-screen locally, escalate only ambiguous/high-risk cases" model reduces what needs to be sent to a paid specialist at all |
| **Enterprise CDSS uncertainty/disagreement flagging + audit trail** | Large hospital CDSS platforms | Licensing and integration cost, IT staff requirement | AuraMed already has a prototype of this (Sections 5.2 of the tech doc) — it is the most reusable existing asset |

**Distinguishing "not available" from "available but inaccessible" (per master-prompt Section 5 requirement):** none of the above are *unavailable* in India in an absolute sense — teleradiology and even some rural breast screening exist. They are **available but priced, integrated, or infrastructure-matched for facilities that already have scan volume, PACS, and consistent connectivity** — which is precisely the segment AuraMed should NOT target as primary.

---

## SECTION 6 — Existing Indian Competitors and Alternatives

- **Niramai (Thermalytix)** — thermal-imaging based breast screening, CDSCO-cleared, ₹100 rural / ₹1,500 urban, 500,000+ women screened, 10,000+ camps, works without mammography hardware at all **[E]**. Directly relevant: proves AI + rural camp deployment + ultra-low pricing is a viable Indian business model — but only for breast, and it is hardware-dependent (thermal sensor), not a software layer over an existing mammogram/USG.
- **Qure.ai (qXR)** — CDSCO-cleared, WHO-endorsed, chest X-ray AI for TB/COVID, <$1/scan, offline-capable, ICMR health-technology-assessment confirmed cost-effective vs. manual **[E]**. Directly relevant: this is the closest existing proof that "cheap, offline, camp-deployable AI triage, integrated into a government programme (NTEP)" is a fundable, scalable Indian model.
- **5C Network** — AI-native teleradiology, 1,500–2,000+ facilities, pay-per-scan ₹200–800, 30-min turnaround, AI pre-reads before a radiologist signs **[E]**. Directly relevant: this is the "specialist-access-as-a-service" competitor whose price point AuraMed must beat or complement, not duplicate — AuraMed's local AI pre-screen should reduce *how many* scans need to go to a paid specialist network like this, and could plausibly become a referral partner rather than a competitor.
- **Teleradiology Solutions (TRS)** — older (2002), traditional model, 2–4 hr turnaround, less AI-native **[E]**.

**None of these researched competitors solve the follow-up/loss-to-care-continuum problem identified in Section 3.** That is AuraMed's clearest white space.

---

## SECTION 7 — Existing Foreign Competitors and Technologies

- Transpara/Insight-class AI mammography double-reader systems (Sweden MASAI trial, 106,000 women) — workload -44%, interval cancers -12%, no rise in false positives **[E]**. Enterprise-priced, EU/US screening-programme integrated.
- Aidoc-class enterprise AI triage platforms (worklist prioritization across modalities) — large-hospital PACS-integrated, high licensing cost **[A — not independently priced in this research pass; flag as unverified in presentation]**.
- CINFinder/AVE (DL Analytics, Global Health Labs, NCI) — cervical precancer AI from smartphone images, validated in Zambia/El Salvador, AUC >0.90 in NIH internal study **[E]**. Not yet commercially deployed at scale; represents open competitive/collaboration space.

---

## SECTION 8 — What Hospitals Actually Pay For

Based on the researched Indian AI-health vendors (not assumption): hospitals and programmes pay for **turnaround speed, reduced specialist workload, cost-effectiveness proven against a health-economic model, and integration ease (DICOM/PACS in 72 hours, no hardware install)** — not for a headline accuracy number **[E — 5C Network, Qure.ai ICMR HTA]**. Government/NGO programmes (Qure.ai's NTEP partnership) pay when a **health-technology-assessment shows a cost-saving ICER** against existing practice **[E]**. This directly validates master-prompt Section 7's instruction: research both AI and non-AI value (turnaround, workflow, ROI visibility) — the evidence confirms non-AI operational value is what closes deals.

---

## SECTION 9 — Top Unmet Problems Worth Solving (Ranked by Evidence Strength)

1. **Loss to follow-up after a positive/high-risk screen** — strongest evidence (9.2% follow-up rate, NFHS-5 1.9% coverage). **[E]**
2. **Specialist scarcity concentrated away from where screening happens** — strong evidence (1:100,000, 70-80% Tier-1). **[E]**
3. **Inconsistent scan/image quality in field conditions, driving both false negatives and wasted repeat visits** — evidenced indirectly (VIA subjectivity literature; no rural-specific evidence found for mammography/USG image quality in this pass — flag as **[A]** pending further search if time allows).
4. **Mismatch between AuraMed's cervical model input (lab cytology) and India's actual screening protocol (VIA)** — strong evidence. **[E]**
5. **No visibility for facility administrators/NGOs/government programmes into screening coverage or outcomes** — inferred from what competitors' ROI/dashboard-style materials emphasize; not independently evidenced for the "administrator pain" claim — **[A]**.

---

## SECTION 10 — Full Feature Archive (Nothing Dropped — Every Feature Kept On the Roadmap)

Per direction: no feature identified in this research is discarded. Every one below is **archived** — either built now, planned near-term, or pitched explicitly as a future upgrade. They are organized into the two layers the product should visibly be built from — an **Intelligence Layer** (the ML/AI work) and a **Workflow Layer** (everything that makes the AI usable as a real clinical/operational product) — plus a supporting **Infrastructure Layer**. Status tags: **[BUILD NOW]** = in the live demo · **[NEAR-TERM]** = realistic within weeks post-finale · **[ROADMAP]** = pitched as a future upgrade, not built.

### A. Intelligence Layer (the AI itself)
1. Breast / cervical / PCOS classifiers + late fusion *(already built)*
2. AI/clinical disagreement detection *(already built)*
3. AI confidence calibration + explicit uncertainty flag **[NEAR-TERM]** — makes the existing fusion score's confidence a first-class, visible output, not just an internal number
4. Image-quality assessment / poor-scan rejection gate **[BUILD NOW]**
5. Grad-CAM explainability *(already built)*
6. Similar-case/reference-image retrieval *(already built)*
7. Model performance/drift monitoring dashboard **[ROADMAP]**
8. VIA-image-based cervical triage model (smartphone cervix photo, aligned to India's actual NPCDCS protocol and WHO/NCI's AVE research direction) — the single biggest strategic upgrade identified in this research; a genuine model rebuild, **[ROADMAP]**, headline of the 12-month plan
9. Longitudinal previous-vs-current scan comparison **[ROADMAP]**

### B. Workflow Layer (what turns the AI into a usable product)
10. Risk-based triage worklist (Normal / Review / Urgent queue) **[BUILD NOW]**
11. Structured referral creation + tracking **[BUILD NOW]**
12. Automated patient **recall system** (3/6/12-month re-screening scheduling, SMS/call-based reminder) **[BUILD NOW as a simulated flow / NEAR-TERM for real SMS integration]** — this is the direct product answer to the travel/wage-loss dropout problem: she is proactively recalled rather than expected to self-initiate a return visit
13. Referral & follow-up closed-loop tracker (Referred → Contacted → Seen → Outcome) **[BUILD NOW]**
14. Facility-level screening coverage / follow-up-completion dashboard **[NEAR-TERM]**
15. Hospital/programme ROI & cost-savings analytics report **[ROADMAP]**
16. Remote/async specialist second-opinion escalation (store-and-forward) **[BUILD NOW as a mocked action / NEAR-TERM for a real partner integration]**
17. **Specialist/hospital referral-network directory**, monetized as a **flat, disclosed platform-listing fee** (never a per-patient cut — see Section 18) **[NEAR-TERM]**
18. Second-reader mode for facilities that already have a doctor (MASAI-style workload-reduction framing, not replacement) **[ROADMAP]**
19. Government/NGO screening-camp batch mode (bulk intake, no PACS required) **[ROADMAP]**
20. Consent and patient-data-sharing management screen **[NEAR-TERM]**
21. Multi-condition single-session orchestration *(already built)*
22. Clinical audit trail *(already built)*

### C. Infrastructure Layer (deployability)
23. PACS/RIS/ABDM-style interoperability adapter **[ROADMAP]** — explicitly kept on the roadmap per direction; even though it will not be live-demoed, it is presented as a stated integration target, not omitted, because large-facility buyers will ask for it directly
24. Image quality assurance at the acquisition layer (device-level guidance, not just post-hoc rejection) **[ROADMAP]**
25. Low-bandwidth / store-and-forward image transfer **[ROADMAP]**
26. Offline-first local/CPU inference mode **[ROADMAP]**
27. Regional-language UI and report output **[ROADMAP]**

These are organized, evidence-checked hypotheses per the master prompt's instruction — Section 11–13 filters which ones make it into the live demo, but **none are removed from the pitch**; everything not built is explicitly shown to the jury as a "Version 2" slide (see Section 28).

---

## SECTION 11 — Feature Comparison (Filtered Against Evidence + Rural/Enterprise Cross-Market Value)

| Feature | Solves an evidenced problem? | Rural value | Large-hospital value | Buildable in ~8 hrs? | AI or workflow? |
|---|---|---|---|---|---|
| Image quality gate | Indirect (VIA subjectivity lit.) | High | High (MASAI-style QC angle) | **Yes** | Light AI (classical CV/simple classifier) |
| Confidence-aware triage worklist | Yes (specialist scarcity) | High | High (matches MASAI evidence) | **Yes** (reuses existing fusion scores) | Reframes existing AI |
| Referral + follow-up closed-loop tracker | **Strongest evidence (9.2% figure)** | Very high | Medium-high (JCI/quality metrics) | **Yes** (state machine, no new ML) | Pure workflow |
| Facility analytics dashboard | Inferred, not directly evidenced | Medium | High (what 5C/Qure.ai sell on) | **Yes** (aggregation of existing data) | Pure workflow |
| Store-and-forward specialist escalation | Yes (specialist access gap) | High | Medium | Partial (mock/simulate remote reviewer for demo) | Workflow + light AI |
| VIA-image cervical pivot | Strong evidence, but a rebuild | Very high | Low | **No** — P2 roadmap only | New AI |
| Offline/edge inference | Evidenced (Qure.ai precedent) | High | Low-medium | No — architecture change, P2 | Infra |
| PACS/ABDM integration | Evidenced as a hospital want | Low | High | No — P2 | Infra |

---

## SECTION 12 — Top 3–5 Product-Defining Features to Build for the Finale

**P0 (build within the ~6–10 realistic working hours available):**

1. **AI-Uncertainty-Aware Triage Worklist.** Reframe the existing fusion score + disagreement detector (already built) as a **facility worklist**: every patient session lands in a Normal / Review / Urgent queue, sorted by risk and by confidence — cases where image and clinical scores *disagree* are automatically pinned to the top regardless of raw score. This is the single highest-leverage change: it converts "three classifiers" into "specialist time-optimization," which is exactly the evidenced value proposition (MASAI: -44% workload; 5C/Qure.ai: turnaround and triage, not raw accuracy, are what's sold).
2. **Referral & Follow-Up Closed-Loop Tracker.** After a report is signed, create a referral record with status states (Referred → Contacted → Seen by Specialist → Outcome Recorded). Add a simple facility view showing "X of Y referred patients have NOT yet reached a specialist." This directly targets the single most evidence-backed failure point in Indian screening (9.2% follow-up).
3. **Image Quality Gate.** Before a scan reaches the ML model, run a lightweight technical-adequacy check (blur/exposure/positioning heuristic; can be a simple CV check or even a rules-based/simulated gate for the demo) and block or flag scans as "Repeat Recommended" rather than silently scoring a bad image. This is cheap, demoable, and directly answers the jury's likely "what happens with a bad rural scan?" question.

**P1 (build if time allows, after P0 is solid):**

4. **Facility Analytics Dashboard** — aggregate the above into "screening coverage," "referral completion rate," "average time-to-specialist" — this is what turns the demo from "an AI tool" into "a program a hospital administrator or NGO would actually buy," and it requires no new ML, only aggregation of data the P0 features already generate.
5. **Store-and-forward Remote Second Opinion (simulated)** — a mocked "send ambiguous case to remote specialist network" action, framed honestly in the demo as a roadmap integration point (e.g., with a 5C Network-style partner), not a live remote reviewer.

**P2 (roadmap only — say so explicitly to the jury, do not attempt to build):**
- VIA-image-based cervical AI pivot (biggest strategic idea in this document, but a genuine model rebuild — present as the 12-month roadmap headline)
- True offline/edge inference
- PACS/ABDM interoperability
- Regional-language support

**REJECT:** generic chatbot features, adding a fourth disease module, cosmetic UI-only changes with no workflow substance.

---

## SECTION 13 — Why Each Selected Feature Creates a Genuine Buying Reason

- **Triage worklist** → answers "why should a facility with one overworked doctor use this?" — it tells that doctor *which of today's 20 patients to look at first*, which is a time-savings claim backed by the MASAI trial's real workload reduction, not a marketing adjective.
- **Follow-up tracker** → answers "what happens after the AI gives a prediction?" (a question the master prompt explicitly anticipates) with the single most defensible unmet-need data point found in this research (9.2% follow-up).
- **Image quality gate** → pre-empts the hardest jury question ("what about a bad rural scan / false negative?") with an honest, demonstrable answer instead of a claim.
- **Facility dashboard** → gives the *administrator* (a distinct buyer from the doctor) a reason to sign a purchase order — visibility and ROI reporting are what actually gets bought, per Section 8 evidence.

---

## SECTION 14 — Exact Customer / User / Payer / Beneficiary

| Role | Who | Notes |
|---|---|---|
| **User** | GP/nurse/technician at a small facility; doctor at a mid-size facility | Not necessarily a specialist — this is the point |
| **Customer/Payer (Tier 1 rural)** | Small hospital/diagnostic centre owner, or an NGO/government screening programme funding camps | Price-per-scan or low monthly fee, mirroring Niramai/Qure.ai |
| **Customer/Payer (Tier 3 enterprise)** | Hospital administrator / procurement at a mid-large facility or chain | Pays for workflow/ROI/analytics, mirroring 5C Network's buyer |
| **Beneficiary** | The patient | Not the direct payer in most researched Indian models |
| **Decision-maker** | Varies — clinical head for small facilities, procurement/IT+clinical committee for larger ones | Do not assume one decision-maker across the whole spectrum |

---

## SECTION 15 — Recommended Product Positioning

Not: *"AI screening for rural hospitals."*
Recommended: **"AuraMed stands alongside the rural woman, not just the hospital — an AI-assisted radiology and oncology screening, triage, and recall system that gets her diagnosed at the local lab, so she never has to sacrifice a day's wage and a long journey just to find out if she's safe."**

This framing does two things deliberately:
1. It makes the *patient's* trade-off (travel cost + lost wages + household responsibility vs. her own health) the emotional and narrative center of the pitch, not the AI. The recall system, referral tracker, and triage worklist all exist specifically so she only has to travel once — for the scan itself — and the system does the traveling for her after that, digitally.
2. It anchors the clinical identity explicitly in **radiology and oncology screening workflow** (breast and cervical imaging/pathology, both oncology-adjacent) rather than a loose "women's health" bundle, which gives the jury a clearer specialist category to map the product against (compare to 5C Network/Qure.ai/MASAI, all radiology-workflow products) while PCOS remains a secondary module within the same intelligence+workflow architecture.

This positioning is deliberately NOT rural-only (per master-prompt Section 32): the triage/follow-up/recall/analytics core is equally sellable to a large hospital wanting workload reduction and administrator-level visibility (MASAI/5C-style value), while the pricing and offline posture make it accessible to a small facility.

---

## SECTION 16 — AuraMed 2.0 Architecture (Product Flow)

```
PATIENT → SCREENING CAPTURE → IMAGE QUALITY GATE → AI ANALYSIS (existing 3 models)
   → FUSION + UNCERTAINTY/DISAGREEMENT SCORE → TRIAGE WORKLIST (Normal/Review/Urgent)
   → CLINICIAN REVIEW (existing) → [If Urgent/Uncertain] REMOTE SPECIALIST ESCALATION
   → REPORT (existing sign-and-lock) → REFERRAL CREATED → FOLLOW-UP TRACKING
   → OUTCOME RECORDED → FACILITY/PROGRAM ANALYTICS DASHBOARD
```

The three ML models remain exactly where they already are (the "AI Analysis" box) — nothing about them needs to be rebuilt for the finale. Everything new is workflow wrapped around them.

---

## SECTION 17 — Low-Cost Rural Deployment Architecture

- **Near-term (what to say, not necessarily build by Sept 30):** browser-based frontend (already React/Vite) + lightweight backend, cloud-hosted for now, with a stated roadmap toward store-and-forward (capture locally, sync when connectivity allows) and CPU-inference-only model variants — both patterns are proven by Qure.ai's real deployment, not invented **[E]**.
- **Do not claim today:** true offline edge inference, on-device model compression, or PACS/ABDM integration — these are **P2 roadmap**, and should be presented as such, honestly, to avoid a jury catching an unsupported claim.

---

## SECTION 18 — Business Model

Three legitimate, disclosed revenue lines — deliberately structured to avoid the "cut practice" referral-commission model, which is not just an ethical concern but is **explicitly illegal under Indian Medical Council (Professional Conduct, Etiquette and Ethics) Regulations, 2002, Regulation 6.4** (prohibits any gift/commission/bonus for referring a patient or diagnostic specimen; Regulation 6.4.2 extends this specifically to diagnostic referrals). Courts have repeatedly upheld this and diagnostic centres have faced formal medical-council investigation over exactly this pattern **[E]**. AuraMed's revenue must never vary by which specialist or hospital a patient is routed to.

- **Small/rural tier (screening + software fee):** low/no CapEx, pay-per-scan or low flat monthly fee for the screening/triage/quality-gate/recall software itself — mirrors Niramai (₹100/scan rural) and Qure.ai (<$1/scan) **[E-informed pricing logic, but AuraMed's own price point is a hypothesis — mark as [H] in the pitch]**.
- **Mid/enterprise tier (subscription + analytics):** subscription + analytics/integration add-ons — mirrors 5C Network's model of pay-per-scan plus enterprise features for larger facilities **[E-informed]**.
- **Referral-network platform fee (the corrected model):** specialists and partner hospitals pay a **flat, disclosed subscription to be listed and reachable on the AuraMed referral/second-opinion network** — the same structural pattern as a teleradiology platform or a professional directory, and comparable in spirit to how 5C Network monetizes its specialist network. The fee is identical regardless of how many or which patients a given specialist ends up seeing, and AuraMed's triage/routing logic must never be influenced by who pays more — this is the one line the pitch should be able to defend without hesitation if a jury member probes it.
- **Government/NGO tier:** programme-level deployment (screening camps), similar to Qure.ai's NTEP partnership — payer is the programme/NGO, not the individual patient or facility.

---

## SECTION 19 — Affordable Pricing Strategy (Illustrative Only — Mark as Hypothetical)

**[H — all figures below are illustrative anchors drawn from competitor pricing patterns, not AuraMed's actual costed pricing]**
- Rural/camp tier: ~₹50–150 per scan-equivalent (anchored to Niramai's ₹100 rural price point)
- Small facility subscription: low flat monthly fee with a scan cap, then per-scan overage
- Enterprise/mid-size: subscription + analytics module, anchored loosely to 5C Network's ₹200–800/scan range as the ceiling AuraMed should undercut for equivalent triage value
- Specialist/hospital network-listing fee: a flat monthly/annual fee to be discoverable and receive routed referrals through AuraMed — structurally a directory/platform fee, not a per-patient commission; illustrative anchor only, needs real costing

State to the jury explicitly: *"These are illustrative anchors based on comparable Indian AI-health pricing, not a costed AuraMed price — real pricing requires a unit-economics exercise we have not yet completed."*

---

## SECTION 20 — Go-To-Market Strategy

**Land-and-expand**, following the pattern the master prompt itself proposes and that Qure.ai/Niramai demonstrate in practice:
1. **Land:** partner with an NGO or diagnostic-camp organizer (mirrors Niramai's 10,000+ camp model) for a pilot deployment at low/no cost, to generate real (not benchmark) validation data.
2. **Prove:** track and publish the follow-up completion rate and triage time-savings from the pilot — these are the two metrics with the strongest evidence base in this research.
3. **Expand:** sell the facility analytics dashboard to hospital administrators as the paid tier, using pilot data as proof.

---

## SECTION 21 — Pilot Strategy

Target 1–2 small diagnostic centres or an NGO-run screening camp (mirroring the Tirunelveli/Tuticorin-style rural camp model in the cited study) for a **retrospective or shadow-mode pilot**: run AuraMed's triage/follow-up logic *alongside* existing practice for a fixed period, and measure follow-up completion rate before/after — this is the single most credible validation available given the timeline, and it directly targets the strongest evidenced problem (Section 3).

---

## SECTION 22 — Validation Strategy (Separated Honestly)

- **Technical:** existing 91.7%/100%/100% figures are **benchmark sanity checks on curated datasets**, not clinical validation — present them as such, not as proof of real-world accuracy.
- **Clinical:** none yet — state this honestly; propose retrospective agreement study with a partner clinician as next step.
- **User:** none yet — propose structured interviews with 2–3 doctors/technicians as immediate next step, do not fabricate any that haven't happened.
- **Business:** none yet — propose pilot-based willingness-to-pay conversation with an NGO/camp organizer as next step.

**Do not claim any of the above exist if they don't** — this is an explicit master-prompt rule and a common way teams lose credibility with juries.

---

## SECTION 23 — Responsible AI / Privacy / Security

- Position explicitly and consistently as **AI-assisted, human-in-the-loop, clinician-controlled** — the existing sign-and-lock/override workflow is a genuine asset here; keep it and foreground it.
- On regulatory: **do not claim CDSCO clearance or any regulatory approval** — Niramai and Qure.ai's real CDSCO clearances took years of validation; AuraMed has none yet. Say this plainly if asked.
- On data: state clearly what is encrypted, what is local vs. cloud, and be honest that today's persistence (in-memory + localStorage per the tech doc) is a **prototype pattern, not production-grade**, with encrypted cloud persistence as a stated next step.

---

## SECTION 24 — Competitive Differentiation

Not "we have AI" (Niramai, Qure.ai, 5C Network all have AI, all CDSCO-cleared or on that path, all already deployed at real scale). The honest differentiation is:
1. **Multi-condition, single-session workflow** spanning three women's-health conditions with one patient/clinician experience (none of the researched single-purpose competitors do this).
2. **Care-continuum focus** (triage + referral + follow-up + analytics) rather than detection-only, targeting the specific evidenced Indian failure point competitors don't address.
3. **Explicit uncertainty/disagreement-aware triage** as a first-class output, not a hidden model internal.

---

## SECTION 25 — Potential Product Moat

Realistically defensible, if pursued: **longitudinal screening + follow-up outcome data** accumulated across facilities (this is what Niramai/Qure.ai have built real moats on — accumulated real-world data, not model architecture). Workflow integration into a specific facility's process and any government/NGO programme relationship are also more defensible than the ML models themselves, which are not differentiated versus published open architectures.

---

## SECTION 26 — Realistic Implementation Plan (Next ~6–10 Hours)

1. Triage worklist view (reuse existing fusion/disagreement scores) — **highest priority**
2. Referral/follow-up status tracker (new data model + simple status UI)
3. Image quality gate (rules-based or simple classifier; can be visibly "simulated" if time is short, but say so honestly in the demo)
4. If time remains: facility analytics dashboard aggregating (1) and (2)
5. If time remains: mocked remote-escalation action for the Urgent queue

Do not attempt the cervical VIA-model pivot, offline inference, or PACS integration before the finale — present these as roadmap only (Section 12, P2).

---

## SECTION 27 — What to Build vs. What to Show as Roadmap

**Build:** triage worklist, follow-up tracker, quality gate, (analytics dashboard if time allows).
**Show as roadmap (slides/talk only, clearly labeled as roadmap):** VIA-image cervical pivot, offline/edge inference, PACS/ABDM integration, regional language, remote specialist network partnership, CDSCO validation pathway.

---

## SECTION 28 — 10–12 Minute Presentation Structure

1. (1 min) Problem — lead with the 9.2% follow-up statistic and the 1:100,000 radiologist ratio, not with "we built 3 ML models."
2. (2 min) The real gap — care-continuum collapse, not accuracy; cite Niramai/Qure.ai/5C as proof this segment is fundable and served only partially.
3. (1 min) The architecture mismatch insight — cervical cytology model vs. India's actual VIA protocol — shows depth of research, not just engineering.
4. (4–5 min) **Live demo** of triage worklist → follow-up tracker → quality gate, narrated as "this is the workflow, the three models are the intelligence layer inside it."
5. (1–2 min) Business model — screening/software fee + platform-listing fee for the referral network (explicitly note this avoids per-patient referral commissions, which are prohibited under Indian medical ethics regulations) — pricing anchors labeled illustrative, pilot plan.
6. (1 min) Honest validation status **and a single "Version 2 Roadmap" slide listing every archived feature from Section 10** (VIA pivot, offline mode, PACS/ABDM, image-quality-at-acquisition, regional language, model drift monitoring, ROI analytics, camp batch mode) — shown explicitly so the jury sees depth of thinking beyond what was built in one day, without claiming any of it is built today.

---

## SECTION 29 — Live Demo Flow

Open on the human framing, not the software: *"Meet [persona] — a rural homemaker who cannot afford to lose a day's wage or travel two hours for a scan she isn't even sure she needs."* She visits her **local lab, once**. Scan captured → **quality gate flags a soft-focus image, requests retake** (proves it's not a rubber stamp) → good scan proceeds → AI analysis + fusion (existing) → **lands in triage worklist as "Review" due to disagreement** (existing disagreement logic, newly surfaced as a queue) → doctor reviews, signs report (existing) → for a Normal result, show the **recall system** scheduling her next screening automatically (3/6/12-month cadence) — she does nothing; for a Review/Urgent result, **referral auto-created** → **follow-up tracker shows pending, then "Seen by Specialist."** Close on the **facility dashboard** showing coverage/follow-up completion — ends the demo on the administrator-value beat, after having opened and closed on the patient-value beat.

---

## SECTION 30 — Top 30 Jury Questions + Honest Answers (Selected Highest-Risk Ones)

- **"Why rural India, why not large hospitals?"** → We're not rural-only; we're rural-first because the constraints there (cost, specialist absence, connectivity) force an efficient design that then also benefits larger facilities (triage/analytics value is evidenced by MASAI at enterprise scale too).
- **"Why can't they just use existing software / Niramai / Qure.ai / 5C?"** → Those solve detection or teleradiology-on-existing-volume. None solve the loss-to-follow-up problem, which our own research shows is the largest measured failure point (9.2% follow-up rate).
- **"What happens when the AI is uncertain?"** → It is explicitly surfaced, not hidden — the disagreement detector routes the case to the Review/Urgent queue and, in the roadmap, to remote specialist escalation.
- **"How do you handle a poor-quality rural scan?"** → Image quality gate rejects/flags before scoring — demoed live.
- **"What is your accuracy, really?"** → Honestly: benchmark-dataset accuracy on curated cases (91.7–100%), not yet validated on a real screening population; we say this directly rather than let the number stand unqualified.
- **"Do you have CDSCO approval / clinical validation / hospital partnerships?"** → No — none of these exist yet, and we will not claim otherwise. Our near-term plan is a shadow-mode pilot with a screening-camp partner.
- **"Can it work offline?"** → Not yet — today it is cloud-based like the current prototype; offline/store-and-forward (proven viable by Qure.ai) is on the 12-month roadmap, not built today.
- **"Why three diseases? Why women's health?"** → Honest answer: the bundling by "women's health" is a positioning convenience, not a proven clinical workflow synergy — the *real* common thread we're proposing is not the disease category but the triage+follow-up workflow layer, which is disease-agnostic and could extend beyond these three conditions.
- **"What's your competitive moat?"** → Not the models (published architectures) — it's accumulated real-world screening + follow-up outcome data and facility/programme relationships, same pattern as Niramai and Qure.ai's actual moats.
- **"Who pays, and how much?"** → Segmented (Section 14/18/19); exact pricing is an illustrative anchor pending a real unit-economics exercise, and we say so.
- **"Do you make money from where you refer a patient?"** → No, deliberately. Per-patient referral commissions are prohibited under Indian Medical Council Regulation 6.4 (and 6.4.2 specifically for diagnostic referrals) — the well-documented "cut practice" problem in Indian diagnostics. AuraMed charges specialists/hospitals a flat, disclosed fee to be listed on the referral network, identical regardless of patient volume or destination, so our triage logic is never financially incentivized to route a patient anywhere in particular.
- **"Why should rural women themselves care about this, not just hospitals?"** → Because the biggest documented reason screening fails in India isn't awareness or fear — it's that a woman who screens positive has to travel again, lose a day's wage, and coordinate around household responsibilities just to get confirmation. AuraMed's recall and referral-tracking system exists so that after her one local visit, the coordination burden shifts from her to the system.

---

## SECTION 31 — Final AuraMed 2.0 Product Blueprint (Summary)

**What it is:** an AI-assisted screening **triage and care-continuum platform** for breast, cervical, and PCOS screening, built around three existing ML models as its intelligence layer, wrapped in image-quality gating, uncertainty-aware triage, referral/follow-up tracking, and facility-level analytics — priced and deployed rural-first, architected to also serve mid-size and large facilities without a separate product line.

**What changed from today's prototype:** nothing about the three models' training or architecture — everything about what happens *before* a scan reaches them (quality gate) and *after* a result is produced (triage, referral, follow-up, analytics).

---

## SECTION 32 — One-Page Answer: "Why Would a Small/Rural Indian Hospital Buy AuraMed?"

Because the actual, evidenced failure point in Indian cancer screening is not "no AI to detect disease" — it's that **9 out of 10 women who screen positive in a real rural programme never reach a specialist**, and that the 1-in-100,000 radiologists India has are almost entirely somewhere else. A small facility doesn't need a better classifier; it needs to know, today, which of its patients are urgent, whether last month's referred patient actually got seen, and whether its screening programme is working at all — questions it currently cannot answer. AuraMed turns the AI screening result it already needs into that workflow, at a price anchored to what Indian rural AI-health programmes (Niramai, Qure.ai) have already proven people will pay, without requiring PACS, a radiologist on staff, or reliable broadband on day one.

---

## Appendix — Sources Consulted (Selected)

- 5C Network industry brief, "Radiologist shortage in India" (2026); 5C Network pricing/comparison pages (2026)
- NFHS-5 cervical screening coverage analysis, *Implementation Science Communications* (2023); Lok Sabha Unstarred Question 882 (2024)
- Vidhubala et al., "Cervical Cancer Care Continuum in South India," *J Epidemiol Glob Health* 10(1), 2019
- Lund University / MASAI trial final results, *The Lancet*, 2026; interim results, *Lancet Digital Health*, 2025
- Qure.ai qXR India HTA (IIPHG/ICMR, 2025); NITI Aayog Frontier Tech case study
- Niramai company materials and press (thebetterindia.com; niramai.com; bwhealthcareworld.com)
- WHO/NCI/Global Health Labs Automated Visual Evaluation (AVE) Target Product Profile (2025); Zambia AVE validation study (medRxiv, 2023)
- CBIS-DDSM dataset documentation, Cancer Imaging Archive / Nature Scientific Data (2017)
- AuraMed internal technical specification (uploaded document) and 18 product screenshots (uploaded)

*Note: this research pass was scoped for speed given the ~1-day timeline and does not constitute exhaustive market research. Claims marked [A] or [H] should be treated as hypotheses for the pitch, not settled facts.*
