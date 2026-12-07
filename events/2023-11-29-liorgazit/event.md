---
title: "The Emergence and Evolution of NLP"
summary: An introductory and practical talk by Lior Gazit covering the foundations of Natural Language Processing, real-world healthcare and industry applications, the shift from traditional preprocessing to BERT and LLMs.
category: Talk
mode: virtual
start: 2023-11-29 18:30
end: 2023-11-29 20:00
timezone: Asia/Kolkata
meeting_link: https://www.youtube.com/watch?v=lmXY-CU0KLE
audience:
  - Begineers
  - Data science enthusiasts
banner: banner.jpeg
tags: [NLP, Machine Learning, Data science]
speakers:
  - Lior Gazit | ML Engineer, S&P Dow Jones Indices
organizer: Tamajit and IITM BS Industry Interaction Cell
posted_by: joinsigmal
---

## About the Session

Through three contrasting case studies—a statistical autocomplete estimator, a clinical cancer-research classifier built with BERT, and an LLM-powered YouTube lecture assistant—the talk illustrates both the mathematical roots of NLP and how rapidly the field has evolved.

Watch the full session recording on [YouTube](https://www.youtube.com/watch?v=lmXY-CU0KLE).

## Key Topics & Timestamps

- **What Is NLP & Why It Matters** [00:05:21] — Defining NLP as enabling computers to understand, interpret, and generate human language (and structured languages like code) to narrow the human–machine gap.
- **Industry Applications** [00:07:21] — How text-rich sectors such as healthcare, finance (news, earnings, market signals), and social media rely on NLP to automate analysis and accelerate decision-making.
- **Core Challenges in NLP** [00:10:30] — Managing massive text volumes while separating signal from noise, capturing context across sentences and documents, and overcoming the cost of manually labeled datasets.
- **Example 1: Autocomplete with Maximum Likelihood Estimation** [00:13:24] — A hands-on probabilistic walkthrough predicting the next word after *"how are"* using historical user text, comparing Maximum Likelihood Estimation (MLE) against simple word frequency and explaining how product goals shape modeling decisions.
- **Example 2: Clinical NLP in Cancer Research (BERT)** [00:22:17] — A real-world project at Memorial Sloan Kettering Cancer Center classifying organ-specific cancer metastases across ~700,000 free-text radiology reports using Google's BERT—capturing clinical nuance beyond simple keyword matching.
- **Example 3: Querying YouTube Lectures with LLMs** [00:35:36] — A code walkthrough using Embedchain (backed by LangChain) and OpenAI's GPT-3.5 API to search, summarize, and translate an hour-long lecture in just a few lines of Python, illustrating how ML engineers' focus is shifting toward orchestration and governance [00:52:08].
- **Mathematical & Algorithmic Foundations** [00:38:26] — Why linear algebra (vectors, matrices, PCA, SVD), probability and statistics, optimization/calculus, and efficient algorithms underpin modern NLP systems.
- **Traditional NLP vs. Modern Language Models** [00:42:05] — Converting text into numerical matrices (one-hot encoding, Bag of Words, TF-IDF) and cleaning/normalizing data for small datasets, contrasted with how BERT and GPT ingest raw text directly—and why text cleaning still matters for noisy inputs like raw HTML [00:45:33].
- **Deep Learning, Multimodal AI & GPT** [00:48:45] — How deep neural networks power language, vision, and audio (including smart speakers pairing speech-to-text with NLP), the rise of multimodal models, and how GPT leverages semi-supervised next-word prediction [00:50:25].

## Q&A Highlights

- **ICD-10 Codes vs. Free-Text Radiology Reports** [00:28:13] — Why insurance billing codes (ICD-10) frequently mismatch exact diagnoses and proved less reliable than extracting insights directly from radiology text.
- **NLP for Financial Earnings Calls** [00:56:37] — Extracting both explicit financial breakdowns and implicit sentiment or vocal/wording signals from earnings transcripts.
- **Pre-Trained Models & Transfer Learning** [00:58:10] — How BERT's 24-layer transformer architecture lets teams reuse pretrained weights and train effective custom classifiers with roughly 2,000 labeled examples.
- **Multilingual NLP & Tone Analysis** [01:01:28] — Handling non-English text via dedicated language models versus translation pipelines, and how tools like Grammarly analyze sentiment and tone [01:02:08].
- **How the YouTube Q&A Pipeline Reads Videos** [01:03:24] — Pulling English transcripts directly from YouTube, or adding OpenAI's Whisper to transcribe audio when captions are unavailable.
