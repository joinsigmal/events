---
title: "Building & Evaluating Indic-LLMs"
summary: "A deep dive into the end-to-end LLM pipeline—exploring dataset creation, model adaptation and why evaluation is the biggest open research frontier for Indic LLMs across India's 22 scheduled languages."
category: Talk
mode: virtual
start: 2025-05-19 19:30
end: 2025-05-19 21:00
timezone: Asia/Kolkata
registration_url: https://iitmparadox.org/events/register/21
meeting_link: https://meet.google.com/eyh-ixow-fux
banner: banner.jpg
audience:
  - Begineers
  - NLP enthusiasts
  - Researchers
tags: [LLMs, AI, IndicNLP, Evaluation, Benchmarks, Data-Centric AI]
speakers:
  - Arun Prakash | Researcher, AI4Bharat, IIT Madras
organizer: LogicLooM 4.0
posted_by: logicloom-sigmal
---

## About the Speaker
 
Mr. Arun is an AI research scientist at AI4Bharat, IIT Madras, with a research focus on accelerating the training and inference of transformer-based models. His work lies at the intersection of efficiency and effectiveness in modern deep learning systems. His [webpage](https://arunprakash-a.github.io/).

## Key Topics & Timestamps

- **The Three-Stage LLM Pipeline** [00:05:10] — Overview of the modern LLM stack: pre-training/post-training datasets ("fuel"), model architectures (dense vs. sparse transformers), and real-world evaluation benchmarks—highlighting how demographic and cultural differences surface once models leave the lab.
- **What Makes Indic LLMs Challenging** [00:11:36] — Extending coverage across all 22 constitutionally recognized Indian languages, building language-specific tokenizers, relying on continual training over open-weight models, and why human-intensive annotation is indispensable.
- **Models vs. Data vs. Evaluation (Live Poll)** [00:14:38] — While half of the audience gravitated toward model building, Dr. Prakash echoes Andrew Ng's data-centric AI view [00:18:16]: transformer architectures have largely stabilized, and the real performance breakthroughs—and hardest unsolved research problems—lie in high-quality data curation and evaluation.
- **The Scale Gap in Pre-Training Datasets** [00:25:50] — Comparing English corpora scaling from C4 (156B tokens) to 1T–12T+ tokens (and why companies now release open weights but keep datasets proprietary) against scarce Indic web representation.
- **Sourcing & Verifying Indic Data (Sangraha)** [00:30:53] — Combining filtered web scrapes, YouTube audio via ASR, scanned PDFs/legal archives via OCR, and human verification—yielding AI4Bharat's **Sangraha** corpus (~251B tokens across 22 languages), still short of what massive 70B+ from-scratch pre-training demands under scaling laws [00:33:29].
- **From Task-Specific ML to General Generative Models** [00:34:43] — How simple next-token prediction combined with scale produces emergent capabilities, black-box behavior, and **in-context learning (prompting)** [00:42:13], alongside practical adaptation paths: continual pre-training, fine-tuning, and instruction tuning using initiatives like Bhashini [00:45:09].
- **Why Evaluation Is the Hardest Bottleneck** [00:48:39] — Navigating open-ended generative outputs, abstract properties like bias and toxicity, why public LLM leaderboards cannot replace custom task-specific evaluation sets [00:53:19], and how tiny prompt formatting or capitalization tweaks can dramatically swing benchmark accuracy [00:58:02].
- **Evaluation Paradigms & Indic Benchmarks** [00:55:00] — Balancing automatic proxy metrics, domain-expert human annotation, and LLM-as-a-judge pipelines, alongside Indic-native evaluation suites such as AI4Bharat's **MILU** and Sarvam's Indic MMLU [00:57:29].

## QnA Highlights

- **How Much Data Does an LLM Need?** [01:04:29] — Estimating token requirements from parameter counts using empirical scaling laws and Chinchilla laws (measured in tokens rather than raw sample counts).
- **Why Not Just Translate Queries to English and Back?** [01:07:40] — Explaining why translate-and-prompt pipelines remain a stopgap due to added latency, degradation beyond sentence-level translation, and loss of native cultural nuance—while also reviewing open-source translation models like AI4Bharat's and Qwen 3 [01:31:11].
- **Cultural Nuances, Code-Mixing & Metric Limits** [01:10:05] — Why fine-tuned English-centric models often fail to sound native in everyday code-mixed speech, and why n-gram overlap metrics like BLEU and ROUGE miss naturalness.
- **RAG & Commercializing Domain Datasets** [01:13:48] — How Retrieval-Augmented Generation (e.g., Perplexity) overcomes knowledge cutoffs with grounded sources, and why specialized vertical datasets (medical, legal) offer stronger commercialization potential than general corpora [01:17:26].
- **AI Safety, Ethics & User Education** [01:19:20] — Discussing RLHF alignment (helpful, harmless, honest), the limits of purely technical guardrails, regulatory balance, and the importance of educating users on LLM limitations.
- **Community Spotlight: Project Indus & SLMs** [01:38:04] — A participant from Tech Mahindra shares insights from building **Project Indus** (a 1.3B-parameter Hindi LLM spanning 37 dialects), touching on Small Language Models (SLMs) and pathways to collaborate with AI4Bharat.

## Live-streaming
 
Please watch [here](https://www.youtube.com/watch?v=yQrcWhDSI4A).

