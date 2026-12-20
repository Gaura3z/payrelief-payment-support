const test = require("node:test");
const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const data = require("../src/data.js");
const engine = require("../src/engine.js");
const model = require("../src/model.js");
const runtime = engine.createRuntime(model, data.intents);

test("model and dataset labels align with no exact train/test overlap", () => {
  assert.deepEqual(model.labels, data.intents.map((i) => i.id));
  const train = new Set(data.intents.flatMap((i) => i.train.map((t) => t.toLowerCase())));
  data.intents.flatMap((i) => i.test).forEach((t) => assert.equal(train.has(t.toLowerCase()), false));
  assert.equal(model.weights.length, model.labels.length);
  assert.ok(model.weights.every((w) => w.length === model.vocab.length));
  const examples = data.intents.flatMap((i) => i.train.map((text) => ({ text, label: i.id })));
  const fingerprint = crypto.createHash("sha256").update(JSON.stringify(examples)).digest("hex").slice(0, 10);
  assert.equal(model.fingerprint, fingerprint, "Retrain the model after changing training examples");
});
test("probabilities normalize and evidence belongs to the predicted intent", () => {
  const result = runtime.analyze("I was charged twice for the same order");
  assert.equal(result.best, "duplicate");
  assert.ok(Math.abs(result.ranking.reduce((sum, r) => sum + r.score, 0) - 1) < 1e-8);
  assert.ok(result.evidence.every((doc) => doc.intent === result.best));
});
test("holdout metrics and baseline are reproducible", () => {
  const evaluation = engine.evaluate(runtime, data.intents);
  assert.equal(evaluation.total, 36);
  assert.equal(evaluation.matrix.flat().reduce((a, b) => a + b, 0), 36);
  assert.ok(evaluation.accuracy > .8 && evaluation.macroF1 > .8);
  const baseline = engine.evaluateBaseline(model, data.intents);
  assert.equal(baseline.total, 36);
  assert.ok(baseline.accuracy >= 0 && baseline.accuracy <= 1);
});
test("out-of-scope examples trigger review", () => {
  const boundary = engine.evaluateBoundary(runtime, data.outOfScope);
  assert.equal(boundary.rejected, boundary.total);
  assert.equal(runtime.analyze("").accepted, false);
});
test("Unicode input produces useful features", () => {
  assert.ok(engine.tokenize("माझा परतावा अजून मिळाला नाही").length >= 4);
  assert.equal(runtime.analyze("Paisa kat gaya par order nahi mila").best, "failed");
});
test("distinct confident clauses require human review", () => {
  const result = runtime.analyze("My refund has not reached my bank account and I was charged twice for the same order");
  assert.equal(result.accepted, false);
  assert.deepEqual(result.multiIntent, ["refund", "duplicate"]);
});
