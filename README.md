# Toxic Chemical Explorer

An interactive reference tool for exploring toxic chemicals and elements — their health hazards, GreenScreen benchmarks, manufacturer accountability data, legislation tracking, safer alternatives, and California Safe Cosmetics Program (CSCP) product counts.

## What it does

Search any of **217 chemicals and elements** by name, CAS number, or chemical class. Each entry includes:

- **Health & ecological hazards** with severity pips (1–5) across cancer, neurotoxicity, endocrine disruption, reproductive harm, persistence, and more
- **GreenScreen benchmark ratings** — BM-1 (Avoid) through BM-4 (Prefer) with color-coded pip indicators
- **Key manufacturers & polluters** — named companies with facility locations, enforcement history, and settlement amounts (80 entries)
- **Legislation tracking** — passed laws and proposed bills at federal, state, and international levels, with US + EU map visualization
- **ChemFORWARD Hazard Bands** — surfaced on the GreenScreen badge when a band differs from, or post-dates, the GreenScreen benchmark
- **Regulatory badges** — WA Safer Products for Washington, Toxic-Free Cosmetics Act, WA PBT rule, and CA Safe Cosmetics Program coverage
- **Safer alternatives** — specific alternatives by product context, sourced from WA Ecology Regulatory Determinations (35 entries)
- **Product status coding** — color-coded product chips: red (banned), orange (partially banned), yellow (abandoned by industry), white (active use)
- **CSCP product counts** — number of cosmetic products reporting each chemical to the California Safe Cosmetics Program
- **System dark mode** — automatically follows OS light/dark preference
- **Related chemicals** — clickable navigation between parent, child, and related entries
- **3D molecular structures** — rotating ball-and-stick models for 89 entries (drag or arrow keys to turn); group entries show a labeled example molecule and plastics show a short chain segment
- **Chemical of the Day** (`daily.html`) — an ambient second-screen page that features one chemical per day with rotating info cards

## Repository structure

```
index.html        — Page shell: styles plus the script tags below. No app logic lives here.
app.js            — The Explorer app, compiled from src/app.jsx. Do not edit by hand.
src/app.jsx       — The Explorer app source (React/JSX). Edit this, then rebuild app.js.
chemicals.js      — The chemical database (~580KB). All 217 entries + alias lookup table.
map-data.js       — US state and EU country outlines for the legislation maps.
molecule3d.js     — The 3D molecule renderer (plain JS), shared by index.html and daily.html.
molecules3d.js    — 3D coordinates for 89 entries, keyed by chemicals.js key. Generated; do not edit by hand.
daily.html        — Chemical of the Day page.
daily-rotation.js — The Chemical of the Day order (a hand-edited list of chemicals.js keys).
daily-states.js   — Simplified US outlines used by daily.html.
tools/build/      — Build script that compiles src/app.jsx into app.js.
tools/molecules/  — molecules3d.json (SMILES per entry) and the script that generates molecules3d.js.
README.md         — This file.
```

Load order in index.html matters: React, ReactDOM, chemicals.js, map-data.js, molecules3d.js, molecule3d.js, then app.js.

**The data and the UI are intentionally separated.** `chemicals.js` is a standalone JavaScript file that exposes `window.CURATED_DB` and `window.ALIASES`. It can be loaded by any future web application, exported to JSON, or migrated to a database without touching the UI code.

## Database coverage

**217 total entries** across:

- **71 curated chemicals** — TFF Toxic Chemicals page, WA Safer Products Cycles 1/1.5/2, WA Toxic-Free Cosmetics Act, WA PBT Rule, Stockholm Convention POPs, GreenScreen BM-1 chemicals, WHO acute pesticides, EWG dietary pesticides
- **110 periodic table elements** — all Z=1–118; 8 route via aliases to existing entries (Hg→heavy metals, As→heavy metals, Cr→hexavalent chromium, Pb→lead, Cd→cadmium, Sn→organotins, Sb→antimony, F→PFAS)
- **12 plastics** — overview, polyethylene, polypropylene, polystyrene, PET, polyurethane, polycarbonate, nylon, microplastics, ABS, bioplastics/PLA (plus PVC in the original 71)
- **5 EDCs** — perchlorate, diethylstilbestrol (DES), vinclozolin, phytoestrogens, UV filters (oxybenzone/octinoxate)
- **1 industrial monomer** — glycidyl methacrylate (Prop 65 carcinogen, EU CMR; added because it falls through every list-based source)
- **3 PlastChem priority groups** — azo dyes, aromatic amines, benzothiazoles
- **2 ChemFORWARD 2026 reclassifications** — caprylyl glycol, phenethyl alcohol (both moved Hazard Band C → Band F on post-assessment reproductive toxicity data)
- **1 chlorinated aromatic** — 1,4-dichlorobenzene (Prop 65 carcinogen, IARC 2B; up to 99% of solid deodorizer blocks by weight)
- **4 consumer-product chemicals** — titanium dioxide, mineral oils (MOSH/MOAH), fragrance (undisclosed mixtures), sodium polyacrylate; added from the 2026 Weaving Voices menstrual product screen
- **8 CSCP/TFF chemicals** — melamine, cyanuric acid, carbon black, toluene, coal tar, retinyl palmitate, ethanolamines (DEA/TEA/MEA), PEG compounds

## Data sources

- [WA Ecology Safer Products Cycle 1](https://apps.ecology.wa.gov/publications/documents/2204018.pdf) — Pub. 22-04-018
- [WA Ecology Safer Products Cycle 1.5](https://apps.ecology.wa.gov/publications/documents/2404024.pdf) — Pub. 24-04-024
- [WA Ecology Safer Products Cycle 2 draft regulatory determinations](https://apps.ecology.wa.gov/publications/documents/2604043.pdf) — Pub. 26-04-043, Nov 2026 (**draft** — comments close Dec 18, 2026)
- [TFF Breast Milk Study 2026](https://toxicfreefuture.org/research/endocrine-disrupting-plastic-chemicals-in-breast-milk/) — Nature journal, peer-reviewed
- [EJF, Poison Plastics (2026)](https://ejfoundation.org/reports/poison-plastics) — EJF analysis of the PlastChem database
- [PlastChem project](https://plastchem-project.org/) — 16,000+ plastic chemicals, hazard criteria
- [OEHHA Proposition 65 list](https://oehha.ca.gov/proposition-65/proposition-65-list) — CA carcinogens and reproductive toxicants
- [ChemFORWARD 2026 Beauty & Personal Care Safer Chemistry Profile](https://www.chemforward.org/news/bpc-products-reveals-areas-to-strengthen-chemical-safety) — 2.9M ingredient occurrences across 156,594 US products
- [Weaving Voices, *The Fine Print on Period Products* (Nov 2026)](https://weavingvoices.org/wp-content/uploads/2026/11/Weave-PFAS-Menstrual-Product-Testing-Report.pdf) — PFAS and ingredient screening of 21 disposable menstrual products
- [CA Safe Cosmetics Program (CSCP)](https://cscpsearch.cdph.ca.gov/search/publicsearch) — CDPH open data
- [Endocrine Society Common EDCs](https://www.endocrine.org/topics/edc/what-edcs-are/common-edcs)
- [GreenScreen for Safer Chemicals](https://www.greenscreenchemicals.org/)
- [Safer States Bill Tracker](https://www.saferstates.org/bill-tracker/)
- [EPA TRI Toxics Tracker](https://edap.epa.gov/public/extensions/TRIToxicsTracker/TRIToxicsTracker.html)
- [EJScreen (preserved)](https://pedp-ejscreen.azurewebsites.net/)

## Deployment

**GitHub Pages** serves the repository root from `main`. The live site is `https://dan-pnw.github.io/Toxic-Chemical-Explorer/` (the repository part of the address is case-sensitive). Chemical of the Day is at `.../Toxic-Chemical-Explorer/daily`.

All the files listed above sit in the repository root and must stay together. Upload the generated files (`app.js`, `molecules3d.js`), not just their sources.

## Changing the app

The browser runs `app.js`, which is compiled from `src/app.jsx`. There is no longer an in-browser JSX compiler, so the old ~50,000-character size limit on the app code is gone.

1. Edit `src/app.jsx`.
2. In `tools/build`, run `npm install` once, then `node build-app.mjs`. It writes `app.js` and checks that the data files still parse.
3. Upload `src/app.jsx` and `app.js` together.

Changes to `chemicals.js` don't need a rebuild.

## 3D structures

`tools/molecules/molecules3d.json` lists one SMILES string per entry, with a `kind` of compound, example (a labeled stand-in for a group entry), ion, or segment (a short polymer chain), plus an optional caption in `rep`. To add or change one, edit that file, then in `tools/molecules` run `npm install` once and `node build-molecules3d.mjs`. The script checks every compound and example against the formula in `chemicals.js` (or its `expect` value) and reports mismatches before you upload `molecules3d.js`. Entries without a 3D model keep the older 2D sketch.

## Updating the database

The database lives in `chemicals.js`. Each chemical entry follows this schema:

```javascript
"entry-key": {
  name: "Chemical Name",
  aka: ["Alias 1", "CAS number"],
  cas: "000-00-0",
  chemClass: { name: "Class name", def: "Definition" },
  desc: "Full description paragraph",
  formula: "C2H4",
  molWeight: "28.05",
  toxicity: [{ label: "Cancer", val: "Description of cancer hazard", sev: 5 }],  // sev optional, 1-5; omit to use keyword heuristic
  gs: { bm: 1, label: "Benchmark 1 — Avoid", detail: "GreenScreen rationale" },
  parents: [], children: [],
  products: ["Product A", { name: "Product B", status: "banned", note: "Banned in 2016" }],
  func: "What this chemical is used for",
  links: [{ t: "Link title", u: "https://..." }],
  // Optional fields:
  manufacturers: [{ name: "Company", note: "Context" }],
  legislation: [{ st: "US", bill: "TSCA", status: "passed", title: "Description" }],
  saferAlternatives: [{ context: "Use case", alt: "Alternative", note: "Details" }],
  altSource: "Source citation",
  cscpData: { count: 1200, note: "Source note", categories: ["Hair care"], searchUrl: "https://..." },
  plastchem: { group: "Phthalates", hazards: {c:83,m:null,r:100,stot:100,edc:100}, useCats: [...], note: "", source: "" },
  ejfAnalysis: { title, summary, categories: [...], caveat, source, url },
  chemforward: { band: "F", previousBand: "C", bandLabel: "...", reclassified: "2026", basis: "...", source: "..." },  // ChemFORWARD Hazard Band A/B/C/D/F/U — no E band
  spwa: "Cycle 1",  // WA Safer Products coverage
  tfca: true,       // WA Toxic-Free Cosmetics Act
  waPBT: true,      // WA PBT Rule
}
```

**Product status values:** `banned`, `partial`, `abandoned` (or omit for active use)

**Alias precedence:** `EXTRA_ALIASES` is a plain object merged after the auto-generated alias loop, so a **duplicate key later in the object silently wins**. When a chemical has both a dedicated entry and membership in a class entry, make sure the class alias does not shadow the specific term (this bug routed `toluene` → BTEX and `coal tar` → PAHs). Audit with: list all `"key":` matches in `EXTRA_ALIASES` and check for repeats.

**Proposed vs. adopted law:** `legislation` rows use `status: "proposed"` for anything not yet adopted, including draft agency determinations. Safer Products for Washington Cycle 2 determinations (published Nov 3, 2026) are **draft** — comments close Dec 18, 2026, final determinations expected June 2027, rule adoption June 2028. Do not cite them as current law.

`status: "failed"` marks a rule that was adopted and then struck down (e.g. the EU CLP carcinogen classification for titanium dioxide, annulled 2022 and upheld annulled in 2025). These rows appear only under the "all" filter, which is the default.

## Tech stack

- React 18.2.0 (CDN)
- JSX precompiled with Babel (`tools/build`); Node.js is only needed when changing `src/app.jsx` or the 3D data
- OpenChemLib (`tools/molecules`) to generate 3D coordinates; nothing chemistry-related loads in the browser
- IBM Plex font family (Google Fonts)
- GitHub Pages (static hosting)
