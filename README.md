# PayRelief Intelligence Lab

An interactive AI engineering workspace for payment-intent classification, evidence retrieval, and model evaluation. The classifier runs in the browser, with optional Gemini guidance through a Node.js service.

[Live workspace](https://gaura3z.github.io/payrelief-payment-support/) · [Model evaluation report](docs/evaluation-report.json) · [Model card](docs/model-card.md)

## What makes it useful

PayRelief explores a practical routing problem. A payment support team needs to classify a description, retrieve relevant guidance, and send uncertain cases for review. The lab makes those decisions inspectable through a working inference console and evaluation dashboard.

- **Trainable classifier** · Multiclass logistic regression over word and character TF-IDF features, trained on 144 synthetic examples across 12 intents.
- **Evidence retrieval** · Cosine-ranked reference articles, filtered to the predicted intent.
- **Decision gate** · Low-score, low-margin, and detected multi-intent predictions are marked for human review.
- **Evaluation** · Held-out accuracy, macro F1, selective accuracy, coverage, per-class precision and recall, an interactive confusion matrix, and a nearest-centroid baseline.
- **Review workflow** · Run fictional descriptions, inspect contributing features, save human labels, copy case summaries, and edit a refund email template.
- **Local execution** · Classification and retrieval work without an API key or backend.
- **Optional Gemini guidance** · Opt-in structured summaries use the locally retrieved references. Local guidance remains available if generation fails.

## Measured results

The hand-authored holdout contains 36 examples, three per intent. All figures below are computed from the checked-in model and dataset.

| Metric | Result |
| --- | --- |
| Top-1 accuracy | 34/36 · 94.4% |
| Macro F1 | 94.3% |
| Nearest-centroid baseline accuracy | 33/36 · 91.7% |
| Decision coverage | 23/36 · 63.9% |
| Selective accuracy | 23/23 · 100% |
| Out-of-scope examples sent to review | 8/8 |

These small synthetic sets are useful for demonstrating the pipeline. They do not establish real-world accuracy, calibration, or production readiness. The evaluation report includes the confusion matrix and misclassified examples.

## Screenshots

Captured from the running application with fictional inputs. Select an image to open it at full resolution.

### Workspace

[![Overview dashboard](docs/screenshots/01-overview.png)](docs/screenshots/01-overview.png)

[![Annotated model snapshot](docs/screenshots/02-overview-annotated.png)](docs/screenshots/02-overview-annotated.png)

### Inference and evidence

[![Triage input](docs/screenshots/03-triage-input.png)](docs/screenshots/03-triage-input.png)

[![Ranked inference results](docs/screenshots/04-triage-result.png)](docs/screenshots/04-triage-result.png)

[![Annotated evidence retrieval](docs/screenshots/05-evidence-annotated.png)](docs/screenshots/05-evidence-annotated.png)

### Evaluation and operations

[![Evaluation metrics](docs/screenshots/06-evaluation.png)](docs/screenshots/06-evaluation.png)

[![Interactive confusion matrix](docs/screenshots/07-confusion-matrix.png)](docs/screenshots/07-confusion-matrix.png)

[![Knowledge base](docs/screenshots/08-knowledge.png)](docs/screenshots/08-knowledge.png)

[![Session run history](docs/screenshots/09-history.png)](docs/screenshots/09-history.png)

[![Mobile overview](docs/screenshots/10-mobile.png)](docs/screenshots/10-mobile.png)

## Architecture

```text
Fictional issue description
        |
        v
Word + character TF-IDF vectorizer
        |
        v
Multiclass logistic regression ----> Ranked intent scores
        |                                  |
        v                                  v
Intent-filtered article retrieval   Score / margin decision gate
        |                                  |
        +----------------+-----------------+
                         v
               Inspectable case output
```

Training runs in Node.js. The generated weights and vectorizer are shipped as a static browser asset. The same inference implementation powers the UI, unit tests, and evaluation report.

- `src/data.js` contains synthetic training, held-out, and out-of-scope examples plus reference articles.
- `src/engine.js` implements feature extraction, training, inference, retrieval, and evaluation.
- `src/model.js` is the generated model artifact with a training-data fingerprint.
- `src/app.js` implements the workspace views and session workflow.
- `scripts/` contains training, evaluation, build, local serving, and screenshot commands.

## Try the workflow

1. Open **Triage console** and run the prefilled Hinglish example.
2. Inspect the ranked scores, contributing terms, and retrieved articles.
3. Save a human review label or expand the support case summary.
4. Open **Evaluation** and select a confusion-matrix cell to inspect examples.
5. Search **Knowledge base** or reopen a session run from **Run history**.

## Local setup

Use Node.js 20 or newer.

```bash
npm ci
npm run dev
```

Open [http://127.0.0.1:4173](http://127.0.0.1:4173).

## Reproduce the experiment

```bash
npm run train
npm run evaluate
npm run check
npm run test:unit
npm run build
npx playwright install chromium
npm test
```

Training regenerates `src/model.js`. Evaluation writes `docs/evaluation-report.json`. The training process is deterministic and uses the training examples only. Browser tests use installed Chrome on Windows when available, otherwise Playwright Chromium.

To regenerate screenshots, keep `npm run dev` running and execute `npm run screenshots` in another terminal.

## Deployment

GitHub Pages serves `src/` through the workflow in `.github/workflows/pages.yml` on pushes to `main`. The static deployment uses local guidance. The build command also copies the static application to `dist/` for other static hosts.

## Optional Gemini setup

Run the Node service to enable Gemini. Copy `.env.example` to `.env` and set `GEMINI_API_KEY` to a newly issued key. Then run

```bash
npm run start:local
```

Open [http://127.0.0.1:4173](http://127.0.0.1:4173). In **Triage console**, select **Use Gemini for guidance** and run an accepted example. This sends the entered description and matching reference articles to Google. Use fictional descriptions.

For a hosted Node service, set `GEMINI_API_KEY` in the service environment and run `npm start`. The service listens on `PORT`. `GEMINI_MODEL` optionally overrides the default `gemini-3.5-flash-lite`. `GEMINI_DAILY_LIMIT` controls the number of generation attempts per 24-hour process window, defaulting to 50. Provider calls may incur charges.

The service uses the [Gemini structured output API](https://ai.google.dev/gemini-api/docs/structured-output). It returns local guidance when the provider is unavailable, times out, returns an invalid response, or reaches the process limit. Ambiguous and multi-intent cases remain in review. The key stays in the server environment.

## Limitations

- Training and evaluation examples are small, manually authored, and may share phrasing. A larger independently collected dataset is needed for meaningful generalization estimates.
- Softmax scores are uncalibrated. The score and margin thresholds are heuristic.
- Retrieval is lexical and restricted to the predicted intent. Incorrect predictions can retrieve irrelevant guidance.
- Hindi, Marathi, and Hinglish examples are limited. Reference articles and interface text are in English.
- Runs and review labels are held in memory and disappear on reload.
- No live bank data, payment actions, accounts, authentication, or role-based access control are implemented. Production identity and access design requires qualified review.
- Guidance is illustrative. Verify official provider instructions before using it in a real support process.

Built by Team Hexforce as an AI engineering portfolio prototype.
