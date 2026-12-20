# PayRelief

A multilingual payment-support workspace that turns a reported issue into a practical action plan and a copy-ready case file.

**Live demo** · [Open PayRelief](https://gaura3z.github.io/payrelief/)
**Repository** · [Gaura3z/payrelief](https://github.com/Gaura3z/payrelief)

## The problem

A customer with a missing refund or an unexpected debit often needs to know what to collect, whom to contact, and what to say. Generic support replies leave those steps unclear.

PayRelief is a browser-based portfolio prototype that guides users through issue selection, offers locally generated next steps, and prepares a structured summary for a support conversation. It uses deterministic sample rules and has no connection to a bank or payment provider.

## Features

- English, Hindi/Hinglish, and Marathi guidance with a guided language picker.
- Twelve selectable issue routes covering refunds, failed payments, UPI, duplicate debits, settlements, unknown transactions, cards, subscriptions, KYC holds, wrong QR payments, disputes, and international payments.
- Free-text keyword routing with a general fallback and a multi-issue triage path.
- A case file with role, next action, indicative timeline, proof checklist, and a copy-ready summary.
- An editable refund escalation template with a copy action.
- Responsive layouts, keyboard focus indicators, and reduced-motion support.

## Screenshot gallery

Screenshots were captured from the locally running app using fictional example inputs. Select any image to open it at full resolution.

### Home and workflow

[![PayRelief home workspace](docs/screenshots/01-home.png)](docs/screenshots/01-home.png)

[![Language selection with annotation](docs/screenshots/02-language-guide.png)](docs/screenshots/02-language-guide.png)

[![Issue picker](docs/screenshots/03-issue-picker.png)](docs/screenshots/03-issue-picker.png)

[![All available issue routes](docs/screenshots/04-all-issues.png)](docs/screenshots/04-all-issues.png)

### Guidance and case files

[![Refund guidance and case overview](docs/screenshots/05-refund-guidance.png)](docs/screenshots/05-refund-guidance.png)

[![Case file workspace](docs/screenshots/06-case-file.png)](docs/screenshots/06-case-file.png)

[![Annotated case file](docs/screenshots/07-case-guide.png)](docs/screenshots/07-case-guide.png)

[![Editable escalation template](docs/screenshots/08-email-template.png)](docs/screenshots/08-email-template.png)

[![Annotated escalation template](docs/screenshots/09-template-guide.png)](docs/screenshots/09-template-guide.png)

### Free text and mobile

[![Hinglish issue routed from free text](docs/screenshots/10-typed-issue.png)](docs/screenshots/10-typed-issue.png)

[![Mobile home workspace](docs/screenshots/11-mobile.png)](docs/screenshots/11-mobile.png)

## User workflow

1. Select a language.
2. Choose an issue or enter a fictional description. Use **Show all issues** to see the full list.
3. Review the guidance and case file. Copy the case or expand the summary to read it.
4. For a refund, open the escalation template, replace its placeholders, and copy the edited text.
5. Select **New issue** to return to issue selection.

Try `Paisa kat gaya par order nahi mila` or `My account was debited twice for one order`. Avoid entering real payment details.

## Architecture

The application is a static site served from `src/`.

- `index.html` contains the workspace, issue picker, composer, and case panels.
- `styles.css` supplies responsive layouts and shared visual styles.
- `mock-engine.js` contains language copy, scenario definitions, keyword matching, case generation, and DOM interactions.
- `scripts/` contains the local server, static build, and screenshot capture script.
- `tests/` contains Playwright browser checks.

The browser selects a scenario locally, builds guidance and a case file, and renders the result. There is no backend, database, payment integration, or external AI service.

## Technology stack

HTML, CSS, vanilla JavaScript, Node.js development scripts, Playwright, and GitHub Pages.

## Local setup

Install Node.js 20 or newer, then run

```bash
npm ci
npm run dev
```

Open [http://127.0.0.1:4173](http://127.0.0.1:4173). You can also open `src/index.html` directly. Clipboard availability depends on browser permissions and context.

## Verification

```bash
npm run check
npm run build
npx playwright install chromium
npm test
```

The browser configuration uses installed Google Chrome on Windows when available and Playwright Chromium otherwise. The build writes the static files to `dist/`. There is no TypeScript configuration.

To regenerate screenshots, start the local server in one terminal and run `npm run screenshots` in another. The capture script writes the gallery images to `docs/screenshots/`.

## Deployment

GitHub Pages is sufficient for this static architecture. The workflow in `.github/workflows/pages.yml` publishes `src/` on pushes to `main`. In the repository's **Settings → Pages**, select GitHub Actions as the source. Check the workflow run and open the resulting Pages URL after deployment.

The contents of `dist/` can also be served by a static hosting provider. A future live integration would require a separately hosted backend and appropriate provider access.

## Known limitations

- The demo uses keyword rules and a short simulated processing delay. It has no trained model, live status checks, or real payment actions.
- Timeline and escalation language is illustrative. Verify current guidance and official support channels before acting.
- No user accounts, authentication, or role-based access control are implemented. Customer and merchant labels describe scenario context only. A production identity and access design needs qualified review.
- Cases live in the current page session and are cleared on reload. There is no database or persistence.
- Some interface labels remain in English while guidance is available in the selected language.

Built by Team Hexforce as an internship portfolio prototype.

