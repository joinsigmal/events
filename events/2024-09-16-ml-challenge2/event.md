---
title: "ML Challenge 2.0"
summary: "The second edition of the AI-ML Challenge"
category: Competition
mode: virtual
start: 2024-09-16 00:00
end: 2024-09-20 00:00
timezone: Asia/Kolkata
meeting_link: https://meet.google.com
audience:
  - Beginners
  - AI/ML enthusiasts
tags: [NLP]
banner: track2.png
organizer: joinsigmal
posted_by: joinsigmal
---


## New track

- **Answer Generation Based on Numerical Reasoning:** Given a news article, a corresponding headline containing a blank space, and a `method` column indicating the reasoning step (e.g., addition, subtraction, rounding, copy/paraphrase), models must comprehend the text and generate the exact newspaper-formatted numerical answer across ~2,000 test cases—evaluated on **Accuracy**.

## Top Performers & Model Showcase Highlights

### Track 1 — Fake News Detection (Re-run)

- **JS Karthik** (macF1: `0.418`) — Built a **Stacking Classifier** (Random Forest + SVC base learners with Logistic Regression meta-learner) paired with SMOTE after handling the single-instance minority class.

### Track 2 — AI-Generated Text Detection (Re-run)

- **Meikanda Sivam Sivakumar** (macF1: `0.979`, highest score across both editions) — Progressed from an initial BERT baseline (`0.41`) to a carefully tuned **RoBERTa-base** classifier using AdamW, warmup scheduling, and learning-curve analysis across 10 epochs.
- **Krish Gupta** (macF1: `0.948`)
- **Lakshya Patel & Soham Katlariwala** (macF1: `0.944`) — Fine-tuned `bert-base-uncased` in PyTorch (batch size 16), outperforming Logistic Regression, SVM, Random Forest, and XGBoost baselines.
- **Pranshu Jaiswal** (macF1: `0.938`) — Demonstrated a lightweight CPU-only pipeline combining frozen `bert-base-uncased` embeddings with class-balanced **Logistic Regression** tuned via 5-fold GridSearchCV (~20 minutes total runtime).

### Track 3 — Numerical Reasoning Answer Generation (New)

| Rank / Highlight | Participants | Test Accuracy | Approach |
| --- | --- | --- | --- |
| 1 | Kartik Agrawal | 0.95 | Fine-tuned **GPT-4o** with structured system/user prompts capturing exact newspaper number formatting |
| 2 | Ripunjay Kumar, Aakashdeep Srivastava, Harsh Singh | 0.86 | Top-performing team submission |
| 3 | Serah Santiago, Priyanshu Sharma | 0.82 | Fine-tuned encoder-decoder **T5** framing masked numerical fill-in-the-blank as sequence-to-sequence generation (validation Acc: `98.75%`, ROUGE-L: `0.98`) |

## Video Resources

- **Orientation Session — ML Challenge 2.0** [Watch](https://www.youtube.com/watch?v=_4UxKPnBqLA)
- **ML Challenge 2.0 Model Discussion & Presentation:** [Watch](https://www.youtube.com/watch?v=WV48xwXkjKQ)
