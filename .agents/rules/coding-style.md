# Hexforce Project Constitution

## Agent Behavior Rules

1. Verification Rule: Check existing files before editing. Never overwrite a working fix without understanding it.
2. Environment Rule: This prototype is no-API. Do not add external API keys, SDKs, CDNs, external fonts, or network calls.
3. Design Rule: Use default dark Neo-Brutalist UI with 3-4px black borders, sharp shadows, Razorpay-inspired blue as the main accent, and red only for real risk states.
4. UX Rule: The first screen must feel like customer support, not a landing page. Start with greeting, language choice, then issue routing.
5. Mobile Rule: Support low-end phones with stable tap targets, no horizontal overflow, safe-area padding, and media queries for small screens.
6. Error Handling Rule: Important JavaScript functions should log their flow with `console.log` so Gaurav can debug and explain it.
7. Communication Rule: Keep explanations short and practical. Give the plan, changed files, verification, and Git commands.
8. Future Scope Rule: `docs/implementation_plan.md` describes a future social intelligence engine. Do not implement that feature until Gaurav explicitly asks.

## Project Context

- Student: Gaurav, FY BTech AI and Data Science
- Team: Hexforce
- Event: Byte Battle Hackathon 2026
- Project: Razor-Relief AI
- Tech: HTML5, CSS3, Vanilla JavaScript
- Constraint: No external APIs for this prototype
- Core flow: Greeting -> language selection -> animated issue routing -> short solution -> escalation email for refund cases
- Unique Phase 1 features: AI Case File Generator and Multi-Issue Red-Flag Triage
- Supported issue types: refund, failed/stuck payment, UPI, double debit, settlement, fraud, card decline, AutoPay, KYC hold, wrong QR, merchant dispute, international payment, multi-issue risk, general safety
