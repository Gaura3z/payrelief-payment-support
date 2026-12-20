const fs = require("node:fs");
const data = require("../src/data.js");
const model = require("../src/model.js");
const engine = require("../src/engine.js");
const runtime = engine.createRuntime(model, data.intents);
const result = engine.evaluate(runtime, data.intents);
const baseline = engine.evaluateBaseline(model, data.intents);
const boundary = engine.evaluateBoundary(runtime, data.outOfScope);
const report = {
  model: { type: "TF-IDF multiclass logistic regression", fingerprint: model.fingerprint,
    trainingSamples: model.trainingCount, epochs: model.epochs, classes: model.labels },
  holdout: { samples: result.total, correct: result.correct, accuracy: result.accuracy,
    macroF1: result.macroF1, coverage: result.coverage, selectiveAccuracy: result.selectiveAccuracy,
    perClass: result.perClass, confusionMatrix: result.matrix,
    errors: result.rows.filter((r) => r.actual !== r.predicted) },
  baseline: { type: "TF-IDF nearest centroid", ...baseline },
  boundary: { samples: boundary.total, rejected: boundary.rejected, rows: boundary.rows },
  notes: ["All examples are hand-authored synthetic data.", "Scores are uncalibrated. Results do not estimate production performance.",
    "Coverage and selective accuracy use the decision gate. Accuracy and F1 use top-1 predictions before gating."]
};
fs.writeFileSync("docs/evaluation-report.json", JSON.stringify(report, null, 2) + "\n");
console.log(JSON.stringify({ holdout: result.total, accuracy: result.accuracy, macroF1: result.macroF1,
  coverage: result.coverage, selectiveAccuracy: result.selectiveAccuracy, baseline: baseline.accuracy,
  boundaryRejected: boundary.rejected + "/" + boundary.total }, null, 2));
