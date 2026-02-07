# FitSense AR – GitHub Copilot Build Guide

This document defines the **architecture, objectives, and end‑to‑end flow** for the FitSense AR hackathon app. These markdown sections are intended to be split into individual `.md` files in the repository and used as **context for GitHub Copilot** during development.

---

## 01_OBJECTIVE.md

### Objective
Build a **confidence‑first AR styling assistant** that helps users try products on themselves in real time and understand **why** certain items or bundles work for them.

### What This App Is
- A decision‑support experience powered by live AR
- A focused, solo‑build hackathon MVP
- A practical layer built *on top of* AR APIs

### What This App Is NOT
- Not a full e‑commerce platform
- Not a brand‑specific catalog clone
- Not an analytics‑heavy system
- Not a generic AR demo

### Success Criteria
- User can try items on themselves using live camera AR
- App explains recommendations clearly and simply
- Demo is stable, visually impressive, and easy to understand in under 2 minutes

---

## 02_PROBLEM_STATEMENT.md

### Problem
Shoppers abandon purchases because they lack **confidence**, not because they lack options.

Existing AR try‑on tools answer:
> "How does this look on me?"

They do not answer:
> "Is this the right choice for me, and why?"

### Opportunity
Reduce choice overload and decision friction by combining:
- Live AR visualization
- Simple AI‑style explanations
- Curated bundles instead of endless catalogs

---

## 03_HIGH_LEVEL_ARCHITECTURE.md

### System Overview

Frontend (Web App)
- Live camera AR try‑on
- Product selection UI
- Recommendation & explanation panels

Backend (Cloud‑Native Service)
- Orchestrates AR API calls
- Handles recommendation logic
- Serves curated product metadata

Infrastructure
- Deployed on Linode Compute (or LKE)
- Public GitHub repository
- Simple REST API

### Design Principles
- One primary user journey
- Minimal state
- Demo‑first reliability

---

## 04_TECH_STACK.md

### Frontend
- React (or equivalent SPA framework)
- Web camera access
- Lightweight state management

### Backend
- Node.js or Python
- REST API
- Simple rule‑based recommendation engine

### AR Layer
- Perfect Corp live AR try‑on APIs

### Cloud
- Linode Compute instance
- Optional containerization

---

## 05_USER_PERSONA.md

### Primary User
- Online shopper
- Wants to see how items look on themselves
- Feels overwhelmed by too many choices

### User Goal
> "Help me quickly choose a look I feel confident about."

---

## 06_END_TO_END_USER_FLOW.md

### Step 1: Start
- User opens the app
- Sees clear value proposition
- Chooses between:
  - Live camera try‑on
  - Sample model (fallback)

### Step 2: Live AR Try‑On
- Camera activates
- User selects from a small curated set (8–12 items)
- Item is rendered in real time on the user

### Step 3: Why It Works Panel
- App shows short explanations such as:
  - Style match
  - Color harmony
  - Occasion fit

### Step 4: Smart Bundle Recommendation
- App suggests 2 complementary items
- Each recommendation includes a reason

### Step 5: Confidence Snapshot
- Summary card with:
  - Best occasion
  - Style label
  - Optional trend insight

### Step 6: Save or Try Again
- User saves look locally or retries
- No authentication required

---

## 07_RECOMMENDATION_LOGIC.md

### Philosophy
Recommendations must be:
- Explainable
- Deterministic
- Simple

### Initial Logic (MVP)
- Match color families
- Balance bold vs neutral items
- Map products to predefined style tags

### Non‑Goals
- No machine learning training
- No user profiling

---

## 08_UI_SCREENS.md

### Screens
1. Landing / Start Screen
2. Camera Permission & Setup
3. Product Selection Grid
4. Live AR Try‑On (Hero Screen)
5. Recommendation & Explanation Panel
6. Confidence Summary Card

### UI Principles
- Large visuals
- Minimal text
- Clear calls to action

---

## 09_DEPLOYMENT.md

### Requirements
- App must be deployed on Linode
- Repository must be public
- README must include setup steps

### Deployment Steps (High Level)
1. Provision Linode Compute
2. Deploy backend service
3. Serve frontend
4. Verify AR integration

---

## 10_DEMO_SCRIPT.md

### 90‑Second Demo Outline
1. Problem statement (10s)
2. Live camera try‑on (30s)
3. Smart bundle + explanation (30s)
4. Why this matters + tech stack (20s)

---

## 11_SCOPE_GUARDRAILS.md

### Explicitly Out of Scope
- Payments
- User accounts
- Real analytics pipelines
- Custom product uploads

### Reason
Protect demo reliability and focus on user confidence.

---

## 12_SUCCESS_METRICS.md

### Hackathon Success Signals
- Judges immediately understand the value
- Live AR works smoothly
- Explanations feel intelligent
- App feels shippable

---

## How to Use This With GitHub Copilot

- Place each section into its own `.md` file
- Keep files open while coding
- Let Copilot infer architecture, naming, and flow from these docs
- Treat this as the single source of truth

---

End of document.

