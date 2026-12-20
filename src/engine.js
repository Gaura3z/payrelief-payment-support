(function (root, factory) {
  const engine = factory();
  if (typeof module === "object" && module.exports) module.exports = engine;
  else root.PayReliefEngine = engine;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  const tokenize = (text) => String(text).normalize("NFKC").toLowerCase().match(/[\p{L}\p{M}\p{N}]+/gu) || [];
  function features(text) {
    const words = tokenize(text);
    const counts = new Map();
    const add = (key, weight) => counts.set(key, (counts.get(key) || 0) + weight);
    words.forEach((word, index) => {
      add("w:" + word, 1);
      if (index) add("b:" + words[index - 1] + " " + word, 1);
      const padded = "^" + word + "$";
      for (let i = 0; i < padded.length - 2; i++) add("c:" + padded.slice(i, i + 3), .35);
    });
    return counts;
  }
  function fitVectorizer(texts) {
    const df = new Map();
    texts.forEach((text) => features(text).forEach((_, key) => df.set(key, (df.get(key) || 0) + 1)));
    const vocab = [...df.keys()].sort();
    const idf = vocab.map((key) => Math.log((texts.length + 1) / (df.get(key) + 1)) + 1);
    return { vocab, idf };
  }
  function makeVectorizer(spec) {
    const index = new Map(spec.vocab.map((key, i) => [key, i]));
    return (text) => {
      const pairs = [];
      let norm = 0;
      features(text).forEach((count, key) => {
        const i = index.get(key);
        if (i === undefined) return;
        const value = Math.log1p(count) * spec.idf[i];
        pairs.push([i, value]); norm += value * value;
      });
      norm = Math.sqrt(norm) || 1;
      return pairs.map(([i, value]) => [i, value / norm]);
    };
  }
  function softmax(logits) {
    const max = Math.max(...logits);
    const exp = logits.map((v) => Math.exp(v - max));
    const sum = exp.reduce((a, b) => a + b, 0);
    return exp.map((v) => v / sum);
  }
  function train(examples, labels, epochs = 400) {
    const spec = fitVectorizer(examples.map((e) => e.text));
    const vectorize = makeVectorizer(spec);
    const rows = examples.map((e) => [vectorize(e.text), labels.indexOf(e.label)]);
    const weights = labels.map(() => new Float64Array(spec.vocab.length));
    const bias = labels.map(() => 0);
    for (let epoch = 0; epoch < epochs; epoch++) {
      const grads = labels.map(() => new Float64Array(spec.vocab.length));
      const bg = labels.map(() => 0);
      for (const [vector, label] of rows) {
        const p = softmax(weights.map((w, k) => vector.reduce((s, [i, v]) => s + w[i] * v, bias[k])));
        p.forEach((prob, k) => {
          const error = prob - Number(k === label);
          bg[k] += error;
          for (const [i, v] of vector) grads[k][i] += error * v;
        });
      }
      const rate = 2.4 / (1 + epoch / 180);
      weights.forEach((w, k) => {
        bias[k] -= rate * bg[k] / rows.length;
        for (let i = 0; i < w.length; i++) w[i] -= rate * (grads[k][i] / rows.length + .00025 * w[i]);
      });
    }
    const round = (n) => Math.round(n * 100000) / 100000;
    return { ...spec, labels, weights: weights.map((w) => Array.from(w, round)), bias: bias.map(round), epochs };
  }
  function createRuntime(model, intents) {
    const vectorize = makeVectorizer(model);
    const docs = intents.flatMap((intent) => intent.articles.map(([title, text], i) => ({
      id: intent.id + "-" + (i + 1), intent: intent.id, title, text
    })));
    const docSpec = fitVectorizer(docs.map((d) => d.title + " " + d.text));
    const docVectorize = makeVectorizer(docSpec);
    const docVectors = docs.map((d) => new Map(docVectorize(d.title + " " + d.text)));
    function classify(text) {
      const start = typeof performance !== "undefined" ? performance.now() : Date.now();
      const vector = vectorize(text);
      const logits = model.weights.map((w, k) => vector.reduce((s, [i, v]) => s + w[i] * v, model.bias[k]));
      const probabilities = softmax(logits);
      const ranking = model.labels.map((id, i) => ({ id, score: probabilities[i], index: i })).sort((a, b) => b.score - a.score);
      const query = docVectorize(text);
      const evidence = docs.map((doc, i) => ({
        ...doc, score: query.reduce((s, [j, v]) => s + v * (docVectors[i].get(j) || 0), 0)
      })).sort((a, b) => b.score - a.score);
      const best = ranking[0];
      const margin = best.score - ranking[1].score;
      const accepted = best.score >= .43 && margin >= .13 && vector.length > 0;
      const contributions = vector.filter(([i]) => model.vocab[i].startsWith("w:") || model.vocab[i].startsWith("b:"))
        .map(([i, v]) => ({ term: model.vocab[i].slice(2), value: v * (model.weights[best.index][i] -
          model.weights.reduce((s, w) => s + w[i], 0) / model.weights.length) }))
        .filter((item) => item.value > 0).sort((a, b) => b.value - a.value).slice(0, 5);
      const end = typeof performance !== "undefined" ? performance.now() : Date.now();
      return { ranking, accepted, margin, evidence: evidence.filter((d) => d.intent === best.id && d.score > 0).slice(0, 2),
        contributions, ms: Math.max(.1, end - start), best: best.id };
    }
    function analyze(text) {
      const result = classify(text);
      const clauses = String(text).split(/\s+(?:and|also|aur|और|आणि|तसेच)\s+/iu).filter((part) => tokenize(part).length >= 4);
      const clauseResults = clauses.length > 1 ? clauses.map(classify).filter((r) => r.accepted) : [];
      const distinct = [...new Set(clauseResults.map((r) => r.best))];
      result.multiIntent = distinct.length > 1 ? distinct : [];
      if (result.multiIntent.length) result.accepted = false;
      return result;
    }
    return { analyze, docs };
  }
  function evaluate(runtime, intents) {
    const labels = intents.map((i) => i.id);
    const matrix = labels.map(() => labels.map(() => 0));
    const rows = intents.flatMap((intent) => intent.test.map((text) => {
      const result = runtime.analyze(text);
      const actual = labels.indexOf(intent.id), predicted = labels.indexOf(result.best);
      matrix[actual][predicted]++;
      return { text, actual: intent.id, predicted: result.best, accepted: result.accepted };
    }));
    const perClass = labels.map((id, i) => {
      const tp = matrix[i][i], support = matrix[i].reduce((a, b) => a + b, 0);
      const predicted = matrix.reduce((s, row) => s + row[i], 0);
      const precision = predicted ? tp / predicted : 0, recall = support ? tp / support : 0;
      return { id, support, precision, recall, f1: precision + recall ? 2 * precision * recall / (precision + recall) : 0 };
    });
    const correct = rows.filter((r) => r.actual === r.predicted).length;
    const accepted = rows.filter((r) => r.accepted);
    return { matrix, rows, perClass, total: rows.length, correct, accuracy: correct / rows.length,
      macroF1: perClass.reduce((s, c) => s + c.f1, 0) / labels.length, coverage: accepted.length / rows.length,
      selectiveAccuracy: accepted.length ? accepted.filter((r) => r.actual === r.predicted).length / accepted.length : 0 };
  }
  function evaluateBaseline(model, intents) {
    const vectorize = makeVectorizer(model);
    const centroids = intents.map((intent) => {
      const center = new Float64Array(model.vocab.length);
      intent.train.forEach((text) => vectorize(text).forEach(([i, v]) => { center[i] += v; }));
      const norm = Math.sqrt(center.reduce((sum, v) => sum + v * v, 0)) || 1;
      return center.map((v) => v / norm);
    });
    let correct = 0, total = 0;
    intents.forEach((intent) => intent.test.forEach((text) => {
      const vector = vectorize(text);
      const scores = centroids.map((center) => vector.reduce((sum, [i, v]) => sum + center[i] * v, 0));
      const best = scores.indexOf(Math.max(...scores));
      correct += Number(intents[best].id === intent.id);
      total++;
    }));
    return { correct, total, accuracy: correct / total };
  }
  function evaluateBoundary(runtime, examples) {
    const rows = examples.map((text) => ({ text, accepted: runtime.analyze(text).accepted }));
    const rejected = rows.filter((r) => !r.accepted).length;
    return { rows, rejected, total: rows.length, rejectionRate: rejected / rows.length };
  }
  return { tokenize, train, createRuntime, evaluate, evaluateBaseline, evaluateBoundary };
});
