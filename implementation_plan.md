# Implementation Plan

## Approval

Approved. The three USPs are strong for Round I because they show customer empathy, domain knowledge, and demo reliability.

## Goals

- Make the first screen feel like a real customer support chatbot.
- Keep the prototype no-API and offline-ready.
- Default to dark mode with Neo-Brutalist styling.
- Remove fake system stats, live settlement feeds, and inactive dashboard elements.
- Support low-end mobile devices with strong responsive CSS.
- Add more realistic issue routes instead of only four basic options.
- Add AI Case File Generator so every answer becomes a support-ready packet.
- Add multi-issue red-flag triage so mixed complaints are not forced into the wrong pathway.
- Use a professional Razorpay-inspired blue palette instead of many loud colors.

## Product Flow

```text
Open app
-> Bot greeting
-> Language selection
-> Small routing animation
-> Issue options appear
-> User taps issue or types problem
-> Mock AI thinks for 2 seconds
-> Short direct solution
-> AI Case File with proof checklist and support summary
-> Refund cases unlock escalation email
-> Mixed issues trigger red-flag triage and case separation
```

## USPs

### 1. Hyper-Local Vernacular Support

Support English plus Hinglish/Marathi slang such as:

- Paisa kat gaya par order nahi mila
- Refund nahi aaya
- Paise katle pan order milala nahi
- Galat QR par payment kar diya

### 2. RBI-Aware Escalation

Refund cases generate a Level 3 Nodal Officer email template with:

- Payment ID
- Amount
- Payment date
- Refund initiated date
- Merchant name
- Requested resolution

### 3. Zero-Latency Architecture

The mock engine is a JavaScript state machine:

- No API key
- No server
- No external dependency
- 2-second simulated thinking state
- Works even if hackathon Wi-Fi fails

## Implemented Issue Routes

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
- General secure payment fallback

## Implemented Unique Feature: AI Case File Generator

After each diagnosis, Razor-Relief generates a structured case file:

- Customer or merchant role
- Issue type
- Required proof checklist
- Timeline
- Next action
- Copy-ready support message

This is the feature that makes the prototype stronger than a normal chatbot. The customer can directly use the generated case file while contacting a bank, merchant, or payment support team.

## Implemented Unique Feature: Multi-Issue Red-Flag Triage

If the customer writes multiple payment problems in one message, Razor-Relief does not blindly pick one route. It detects connector words like `and`, `also`, `और`, and `आणि` plus multiple issue categories, then shows a red-flag triage response.

This tells the customer to:

- Separate issues by Payment ID or UTR.
- Handle fraud or wrong QR signals first.
- Create one support case per payment.
- Then follow the correct refund, failed payment, settlement, or KYC route.

## Files

- `src/index.html`: chatbot shell, language panel, issue panel, composer, escalation drawer
- `src/styles.css`: dark Neo-Brutalist mobile-first UI with Razorpay-inspired blue accents
- `src/mock-engine.js`: multilingual mock engine and UI controller
- `src/mock-engine.js`: AI Case File generation, copy-ready summaries, and multi-issue red-flag triage
- `README.md`: judge-facing explanation
- `.agents/rules/coding-style.md`: workspace rules for future AI edits

## Verification Checklist

- JavaScript syntax check passes.
- No `fetch`, `XMLHttpRequest`, external URL, or CSS import.
- Language selection unlocks issue routing.
- Issue buttons work on mobile and laptop.
- Refund path shows escalation email.
- Every issue path shows AI Case File.
- Multi-issue text shows red-flag triage instead of a random single route.
- Click outlines/tap highlights are controlled.
