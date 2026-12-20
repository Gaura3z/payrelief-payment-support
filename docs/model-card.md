# Model card

## Intended use

PayRelief demonstrates payment-intent routing and evidence retrieval in a local portfolio workspace. It is intended for fictional examples and educational evaluation.

## Model

The classifier is a 12-class linear softmax model trained with full-batch gradient descent. Features combine word unigrams, word bigrams, and weighted character trigrams. The TF-IDF vocabulary and document frequencies are fitted on training examples only. Training uses 400 epochs and L2 regularization. The generated artifact records a fingerprint of the training examples.

The decision gate accepts a prediction when the top score is at least 0.43 and its margin over the second score is at least 0.13. A clause check also requests review when two distinct intents independently pass those thresholds. Scores are uncalibrated. Articles are ranked by cosine similarity within the top predicted intent.

## Data

The dataset contains 144 training examples, 36 held-out examples, and 8 out-of-scope examples. All were manually authored as synthetic demonstrations. Each intent has 12 training examples and 3 held-out examples. Exact train/test overlap is checked by a unit test. Similar phrasing may still occur across splits.

## Evaluation

The current report is in [evaluation-report.json](evaluation-report.json). Top-1 accuracy and macro F1 use predictions before gating. Coverage is the fraction accepted by the gate. Selective accuracy is the accuracy among accepted examples. The nearest-centroid baseline uses the same training vocabulary and holdout.

## Limitations

The holdout is small and is not representative of production traffic. Out-of-scope rejection was evaluated on only eight unrelated examples. Multilingual coverage is limited. Mixed-intent requests and unfamiliar phrasing may be misrouted. The model has no access to actual payment state. Human review and independent evaluation are necessary before any real-world use.
