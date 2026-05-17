# Tiffany — FYP2 Project Context

## Who
- **Name**: Tiffany Yew Yieng Jeng
- **Email**: bcs23090027@student.uts.edu.my
- **Programme**: Bachelor of Computer Science (Honours), University of Technology Sarawak (UTS)
- **Stage**: FYP2 (Final Year Project 2)

## FYP Title
**"A Web-Based Blind-Box Collectible Doll Store (KnockKnock)"**

## Research Objectives
1. To design and develop a web-based blind-box collectible doll store with 3D interactive previews and blind-box ordering functionality.
2. To evaluate the usability and effectiveness of the developed system through user testing and performance analysis.

## Research Framework
- **Philosophy**: Pragmatic
- **Strategy**: Design Science Research (DSR) — Peffers et al. (2007)
- **Dev Methodology**: Agile (Sprints)
- **Evaluation**: Technology Acceptance Model (TAM) — Perceived Usefulness (PU) + Perceived Ease of Use (PEOU)
- **Sampling**: Non-probability / Purposive sampling, target 16–35 age group, blind-box enthusiasts

---

## Tech Stack (Actual)
| Layer | Technology |
|---|---|
| Frontend | React (TypeScript) + Vite |
| 3D Rendering | React Three Fiber (@react-three/fiber) + Drei (@react-three/drei) |
| State Management | Zustand |
| Backend/Auth | Google Firebase (Firestore + Authentication) |
| IDE | Cursor (AI-powered) |
| 2D Concept Art | Imagine.art |
| 3D Model Gen | Tripo AI → .glb files |
| Marketing Assets | Lovart |

> ⚠️ NOT Vue.js — original FYP1 report said Vue.js but actual code is React+TypeScript.

---

## Actual Firestore Database Structure
**Collections:**
- `users` — one doc per user_id; contains embedded arrays: orders[], accessoryOrders[], collection[], wishlist[], characterWishlist[], savedAddresses[], cartItems[]
- `orders` — admin-level; each doc has order_id, user_id, userName, userEmail, seriesId, date, status (to-unbox / unboxed), characterId, price, shipping_status (processing/shipped/delivered)
- `accessories` — phone cases and keychains; fields: accessory_id, kind, title, description, price, image refs
- `seriesConfig` — admin overrides for series (price, featured flag, active/inactive)

**Static (NOT in Firestore):**
- Series & Characters data → `src/data/products.ts` (hardcoded)
- .glb model paths → hardcoded in `src/pages/ProductDetail.tsx` as character ID mapping

---

## Key Pages
- `Home.tsx` — hero banner (auto-play 3 slides), Story Panel (series narratives), Bunga Raya + Awan Larat cultural motifs, teal-cyan accent #85e0e0
- `Shop.tsx` — searchable series card list
- `ProductDetail.tsx` — blind box packaging + character list + React Three Fiber 3D Canvas
- `CharacterDetail.tsx` — 3D model viewer (rotate/zoom), folklore story, rarity
- `Unboxing.tsx` — shaking → opening → revealed animation; weighted rarity (Common 70%, Rare 25%, Secret 5%); confetti
- `Collection.tsx` — unlocked characters gallery
- `Cart.tsx` / `Checkout.tsx` — auth check: `if (!user) navigate('/')` applies to ALL checkout
- Admin pages in `src/pages/admin/`

---

## Chapter 3 — Status: DONE ✅
**File**: `C:\Users\User\Desktop\knockknock\knockknock-website\Chapter_3_Final.docx` (3.2MB)
**Build script**: `outputs/build_ch3.py` (880 lines, saves to /tmp then cp to workspace)

**Structure:**
- 3.1 Introduction
- 3.2 Research Philosophy (Pragmatic)
- 3.3 Research Strategy (DSR)
- 3.4 System Development Methodology (Agile) + 3.4.1 AI Tools
- 3.5 AI-Driven Content Generation Workflow
- 3.6 Data Collection Methods (TAM survey) + 3.6.1 Survey + 3.6.2 Instrument
- 3.7 Population and Sampling + 3.7.1 Target + 3.7.2 Strategy
- 3.8 Data Analysis Techniques + Table 3.1 + 3.8.1 Quantitative
- 3.9 Ethical Considerations
- 3.10 Proposed Website Design
  - 3.10.1 User Navigation Flowchart (Figure 3.3: new_flowchart.png)
  - 3.10.2 Use Case Diagram (Figure 3.4: new_usecase.png)
  - 3.10.3 Database (Figure 3.5: new_database.png)
  - 3.10.4 Design Concept and Visual Identity ← moved from FYP1 Ch4
  - 3.10.5 Landing Page Interface (Figure 3.6: ui_home.png — PLACEHOLDER)
  - 3.10.6 Shop and Product Detail Interface (Figures 3.7, 3.8: ui_shop.png, ui_product.png — PLACEHOLDER)
  - 3.10.7 Interactive 3D Preview Interface (Figure 3.9: ui_3d.png — PLACEHOLDER)
  - 3.10.8 Unboxing Experience Interface (Figure 3.10: ui_unboxing.png — PLACEHOLDER)
- Chapter Summary
- References (10 refs)
- Appendix A: TAM Survey Questionnaire (Google Form)

**Embedded images (in ch3_imgs/):**
- image5.png → Fig 3.1 DSR Model
- image3.png → Fig 3.2 Agile Model
- new_flowchart.png → Fig 3.3
- new_usecase.png → Fig 3.4
- new_database.png → Fig 3.5
- ui_home/shop/product/3d/unboxing.png → Figs 3.6–3.10 (NOT YET PROVIDED)

**ACTION NEEDED**: Tiffany needs to take 5 screenshots of the live site (https://tyknock-46c05.web.app) and save them as ui_home.png, ui_shop.png, ui_product.png, ui_3d.png, ui_unboxing.png into the ch3_imgs folder, then re-run build_ch3.py.

---

## UAT Form — Status: DONE ✅
**URL**: https://docs.google.com/forms/d/e/1FAIpQLSeeinca9NrGze93kKKbK1v8tZ2-7AdttFCxI5j538fFIYdFeQ/viewform

**Optimized structure (15 questions total):**
- Intro: who Tiffany is + FYP description + why UAT (Objective 2 explicitly stated)
- Section A — About You (3 Qs): Age, online shopping frequency, blind box experience
- Section B — Task Completion (5 Qs): Browse Shop / 3D preview / Cart+Checkout / Unboxing / Collection — each ✅/⚠️/❌
- Section C — System Effectiveness (5 Likert 1–5): 3D preview vs static photo / end-to-end flow / ease of navigation / Malaysian cultural elements in interface / overall meets expectations
- Section D — Overall Feedback (2 Qs): liked most / would improve

**Teacher feedback addressed:**
- Intro now clearly states who, what FYP, why UAT
- Effectiveness Qs explicitly tied to 2 research objectives
- Removed opening "testing as user or admin?" question
- Malaysian culture question: "The interface design reflects Malaysian cultural elements (e.g., patterns, themes, or aesthetics)"

---

## Chapters Still Pending
- Chapter 4 — UAT results analysis + UI design details (new; Tiffany will run UAT first)
- Chapter 5 — Conclusion & Future Work

---

## Working Preferences
- Responds in Chinese (Mandarin) for requests, English for document content
- Prefers concise responses, no excessive bullet formatting in chat
- Document style: Times New Roman 12pt, 1.5 line spacing, justified, A4 with 1.25" margins
- Uses python-docx (NOT npm docx) to generate Word files
- Output path workaround: save to /tmp first, then `cp` to workspace (permission issue with outputs/ dir)
- Gap analysis vs senior Tristan's top-5 report was requested but not yet delivered

## Senior's Report for Reference
- **Tristan Lo Chen Hong** — top-5 FYP report at `C:\Users\User\Documents\fyp example tristan.pdf` (143 pages)
- His Ch3 strengths: broad SDLC comparison table before choosing methodology, dedicated justification section, phase-by-phase Sprint breakdown table, comprehensive component table (Table 3.3), concrete testing plan
