# ⚡ Razor-Relief AI

> **AI-Powered Payment Resolution Engine** — Diagnose and resolve stuck Razorpay payments. Instantly. In your language.

**Team Hexforce** | Byte Battle Hackathon 2026 | ZCOER

---

## 🎯 Problem Statement

Every day, thousands of Razorpay users face **stuck payments, delayed refunds, and settlement confusion**. The current support system is slow, generic, and English-only — leaving millions of regional-language users underserved.

## 💡 Our Solution

**Razor-Relief AI** is an intelligent, multilingual payment resolution assistant that doesn't just answer questions — it **solves problems**.

---

## 🏆 Why We're Different (USPs)

### 1. 🌐 Hyper-Local Vernacular Intelligence
Unlike basic ChatGPT wrappers, Razor-Relief understands **regional payment slang** in three languages:
- **English**: "My refund hasn't come through"
- **Hindi**: "पैसा कट गया पर ऑर्डर नहीं मिला"
- **Marathi**: "पैसे कट झाले पण ऑर्डर नाही आली"

This serves **500M+ non-English speakers** who face payment issues daily.

### 2. ⚖️ RBI-Compliant Legal Escalation
Most tools just say "wait 5-7 days." We go further:
- **Auto-generates** a ready-to-send, legally formatted escalation email to the Bank's Nodal Officer.
- Based on the **RBI Ombudsman Scheme 2021** and **RBI Circular on Unauthorized Transactions 2017**.
- The email includes all required fields: Payment ID, dates, TAT violation reference.
- Available in **English, Hindi, and Marathi**.

### 3. 🚀 Zero-Latency Mock Architecture
Our prototype uses a **Mock AI Engine** — a keyword-matching state machine — that guarantees:
- ✅ **100% demo reliability** (works without Wi-Fi)
- ✅ **Zero API costs** during prototyping
- ✅ **Instant responses** with simulated thinking animation
- ✅ **Production-ready prompt logic** for easy migration to Gemini/GPT APIs

> *"We used a Mock Engine for the demo to ensure zero latency, but our prompt logic is ready for deployment."*

---

## 🏗️ Architecture

```
User Input (EN/HI/MR)
       ↓
Language Detection (User Toggle)
       ↓
Mock AI Engine (Keyword State Machine)
       ↓
┌──────────────┬──────────────┬──────────────┐
│ Refund       │ Stuck Payment│ Settlement   │
│ Analysis     │ Diagnosis    │ Explanation  │
└──────┬───────┴──────┬───────┴──────┬───────┘
       ↓              ↓              ↓
Expert Response + Escalation Email + Dashboard Update
```

## 🛠️ Tech Stack

| Layer        | Technology                       |
|--------------|----------------------------------|
| Frontend     | HTML5, CSS3, Vanilla JavaScript  |
| Design       | Friendly Minimalist (Custom CSS) |
| AI Engine    | Multilingual Mock State Machine  |
| Languages    | English, Hindi (हिंदी), Marathi (मराठी) |
| Typography   | Inter, JetBrains Mono            |
| Responsive   | 320px → 4K (8 breakpoints)       |
| Dark Mode    | Auto-detect (prefers-color-scheme)|

## 📂 Project Structure

```
hexforce-razor-relief/
├── src/
│   ├── index.html       ← Main application
│   ├── styles.css       ← Friendly Minimalist design system
│   └── mock-engine.js   ← Trilingual Mock AI Engine
├── .agents/rules/
│   └── coding-style.md  ← AI agent workspace rules
├── docs/                ← Pitch deck & abstract
├── assets/              ← Logos & media
├── .gitignore
└── README.md
```

## 🚀 How to Run

```bash
git clone https://github.com/YOUR_USERNAME/hexforce-razor-relief.git
cd hexforce-razor-relief
# Open src/index.html in any browser — that's it!
# No server. No API keys. No dependencies.
```

## 🎮 Demo Scenarios

| Type "..."                            | Language | Response                        |
|---------------------------------------|----------|---------------------------------|
| "My refund has not been processed"    | EN       | Refund analysis + escalation    |
| "पेमेंट अटक गया है"                    | HI       | UPI timeout diagnosis           |
| "माझे सेटलमेंट कधी मिळेल?"              | MR       | T+2 settlement explanation      |
| "I see an unauthorized transaction"   | EN       | Chargeback + RBI rights guide   |

## 📱 Responsive Design

Works flawlessly on:
- 📱 Budget Android (320px) — Jio Phone, Redmi Go
- 📱 iPhone SE (375px) — compact layout
- 📱 Standard phones (480px) — optimized touch targets
- 📱 Large phones (600px) — comfortable spacing
- 🖥️ Tablets (768px) — sidebar drawer
- 💻 Laptops (1200px) — full two-column layout
- 🖥️ Monitors (1600px+) — expanded content

Also supports:
- 🌙 **Auto Dark Mode** (system preference)
- ♿ **Reduced Motion** (accessibility)
- 📱 **Safe Areas** (notch phones)
- 👆 **Touch Optimization** (44px tap targets)

## 👥 Team Hexforce

Built by the Team Hexforce for Byte Battle Hackathon 2026 at ZCOER.

## 🏫 Hackathon

- **Event:** Byte Battle 2026
- **College:** ZCOER (Zeal College of Engineering & Research)
- **Track:** FinTech / AI-Powered Solutions

## ⚡ Honest Engineering Disclosure

This project was built with the assistance of AI coding tools as a learning accelerator — every function was understood, the architecture is defensible in Q&A, and domain research on RBI guidelines and Razorpay's payment infrastructure was applied by the team.

---

*Built with ⚡ by Team Hexforce*
