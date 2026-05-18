# Razor-Relief AI

Customer-first payment rescue chatbot for Razorpay-style payment issues.

**Team:** Hexforce
**Event:** Byte Battle Hackathon 2026
**Build:** HTML, CSS, Vanilla JavaScript
**Prototype Rule:** No external APIs

## The Big Idea

Most payment support bots only say "please wait." Razor-Relief AI gives a direct next step: what happened, what proof to collect, how long to wait, and when to escalate.

The app now opens like a real support chatbot:

1. Customer chooses a language.
2. App shows routed payment issue options.
3. Customer taps an issue or types slang like `Paisa kat gaya par order nahi mila`.
4. Mock AI Engine thinks for 2 seconds.
5. Customer gets a short solution path.
6. Razor-Relief generates an AI Case File with proof checklist, timeline, next action, and copy-ready support summary.

## Killer USPs

### 1. Hyper-Local Vernacular Support

The mock engine understands English plus Hinglish/Marathi payment slang:

- `Paisa kat gaya par order nahi mila`
- `Refund nahi aaya`
- `Paise katle pan order milala nahi`
- `Galat QR par payment kar diya`

This makes the prototype feel built for real Indian users, not only English-speaking customers.

### 2. RBI-Aware Escalation Workflow

For refund cases, Razor-Relief AI generates a ready-to-edit Level 3 Nodal Officer escalation email. It asks for proof fields like Payment ID, amount, payment date, refund date, and merchant name.

Important: this is a prototype template, not legal advice. The customer should still use official bank, merchant, Razorpay, and RBI complaint channels as applicable.

### 3. Zero-Latency No-API Architecture

The demo works offline. No Wi-Fi, no API key, no payment gateway access, no server.

Pitch line:

> We used a Mock AI Engine for the demo to ensure zero latency and zero API risk. The same routing logic can later be connected to Gemini, GPT, or a real support backend.

### 4. AI Case File Generator

This is the main product differentiator for Round I. The app does not stop at a chat reply. Every diagnosis creates a structured support case file:

- Customer or merchant role
- Issue type
- Required proof checklist
- Timeline
- Next action
- Copy-ready message for bank, merchant, or support teams

This makes Razor-Relief feel like a payment resolution system, not only a chatbot.

### 5. Multi-Issue Red-Flag Triage

Real customers often write many problems in one message: refund, failed order, fraud, settlement, and KYC together. Razor-Relief detects that as a risk signal and tells the customer to split cases by Payment ID before taking action.

This prevents wrong routing and makes the prototype feel more like a serious fintech support assistant.

## Current Issue Routes

- Refund not received
- Money debited, order failed
- UPI app issue
- Double debit
- Merchant settlement
- Unknown transaction or fraud
- Card declined
- AutoPay or subscription
- KYC or payout hold
- Paid wrong QR or wrong UPI ID
- Merchant dispute
- International payment failure
- Multi-issue red-flag triage
- General secure payment fallback

## UX Decisions

- Dark mode is the default.
- Visual style is Razorpay-inspired: dark navy shell, blue primary actions, pale blue support cards, red only for risk.
- Startup screen redirects the user into the AI chatbot experience.
- Fake live settlement/status dashboards were removed.
- The first screen is now a guided chatbot.
- Issue options animate after language selection.
- Hindi uses proper Devanagari Hindi.
- Marathi uses proper Devanagari Marathi.
- Mobile-first CSS supports low-end phones and small screens.
- Browser tap highlight and unwanted click outlines are suppressed.

## Project Structure

```text
hexforce-razor-relief/
|-- .agents/
|   `-- rules/
|       `-- coding-style.md
|-- assets/
|-- docs/
|   `-- implementation_plan.md
|-- src/
|   |-- index.html
|   |-- styles.css
|   `-- mock-engine.js
|-- implementation_plan.md
|-- .gitignore
`-- README.md
```

## How To Run

Open this file in any browser:

```text
src/index.html
```

No install, no server, no API key, no internet required.

## Demo Inputs

Try these during judging:

```text
Paisa kat gaya par order nahi mila
```

```text
Mera refund nahi aaya, paisa wapas nahi mila
```

```text
My account was debited twice for one order
```

```text
Maine galat QR par payment kar diya
```

```text
My subscription autopay is still charging me
```

## Code Explanation

The main logic lives in `src/mock-engine.js`.

- `LANG_TEXT` stores language-specific UI copy.
- `SCENARIOS` stores issue routes, keywords, prompts, and short solutions.
- `MockAIEngine.analyze()` simulates a 2-second AI thinking state.
- `matchScenario()` detects user intent using keywords and slang.
- `shouldFlagMultiIssue()` detects combined issue reports and sends them to the red-flag triage path.
- `buildCaseFile()` creates the AI Case File object.
- `formatCaseFileText()` creates the copy-ready support summary.
- `generateEscalationEmail()` creates the refund escalation template.
- UI controller functions handle language selection, route reveal, chat messages, copy email, and mobile-friendly composer behavior.

## Future Scope

The future scraping and social intelligence idea is documented in `docs/implementation_plan.md`. It is intentionally not implemented in Phase 1.

## Git Commands

```bash
git add .
git commit -m "Upgrade Razor-Relief chatbot flow"
git push origin main
```

## Honest Engineering Disclosure

This prototype was built with AI coding assistance as a learning accelerator. Team Hexforce understands the code flow, can explain the mock engine, and can defend why no-API architecture was chosen for a reliable screening demo.
