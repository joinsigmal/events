---
title: "Navigating the Realms of Data science"
summary: The finale system presentation of LogicLooM (Margazhi '25, Paradox IIT Madras), featuring a keynote and live AI-co-hosted session by S. Anand on LLM evolution, 'LLM psychology' and AI agents, followed by 13 finalist team presentations on automated news headline generation.
category: Talk
mode: virtual
start: 2025-01-06 18:00
end: 2025-01-06 20:00
timezone: Asia/Kolkata
meeting_link: https://www.youtube.com/watch?v=sK7R5y0uWXM
tags: [Data science]
audience:
  - Beginners
  - AI/ML enthusiasts
  - ML, NLP practioners
speakers:
  - S Anand | CEO, Gramener
banner: workshop.png
organizer: LogicLooM 3.0
posted_by: logicloom-sigmal
---

## About the Session

Hosted as part of **Margazhi '25** by **Paradox, IIT Madras**, this session marks the **Grand Finale of LogicLooM: The Algorithmic Chase**—an AI/ML and NLP competition that grew past 700+ registrations in this edition [02:37:11]. The event unfolds in two parts: an interactive keynote with **S. Anand** (co-hosted live with ChatGPT Voice) unpacking the rapid trajectory of Large Language Models, followed by live model pitches and app demos from the **top 13 finalist teams** tackling an automated multilingual news headline generation challenge [00:08:52].

Watch the full session recording on [YouTube](https://www.youtube.com/watch?v=sK7R5y0uWXM).

## About the Guest Speaker

**S. Anand** is the Founder of **Gramener**, a data science company focused on transforming raw data into visual stories, and is recognized as one of India's top 10 data scientists. A regular TEDx speaker and an officially designated **"LLM Psychologist,"** he is a gold medalist from IIM Bangalore, an alumnus of IIT Madras and London Business School, and has previously worked with IBM, Infosys Consulting, Lehman Brothers and BCG.

## Part 1: Keynote & Interactive Q&A — Key Topics & Timestamps

- **Pace of LLM Innovation: Cost vs. Quality** [00:12:22] — Mapping model progress on cost per million tokens against Chatbot Arena (LM Arena) Elo scores, highlighting Pareto-optimal frontier leaps (Llama 2/3, Claude 3 Haiku, GPT-4/4o mini, Gemini 1.5 Flash/Pro, Gemini Experimental, o1/o3) and why GPU investment, untapped/synthetic data (e.g., DeepSeek), and test-time reasoning suggest innovation is unlikely to plateau soon [00:20:19].
- **Live Co-Host Dialogue with ChatGPT** [00:23:48] — Exploring practical and creative everyday AI uses—from summarizing textbooks, building flashcards, and analyzing personal data (emails, sleep logs) to Anand's personal project co-authoring Brandon Sanderson *Stormlight Archive* short stories with Claude [00:26:05].
- **Risks & Trade-Offs of AI Dependence** [00:30:36] — Weighing cultural monoculture, intellectual atrophy, bias amplification, and system over-reliance against historical technological trade-offs such as calculators and washing machines.
- **Upskilling & "LLM Psychology"** [00:36:39] — Focusing on prompting, architecture fundamentals, hybrid skills (linguistics, psychology, ethics), and aiming for 20–50 daily LLM interactions to treat AI as a true working partner [00:38:47]. Covers why grammar and psychological incentives alter LLM accuracy and demonstrates how persuasively LLMs can fabricate plausible-sounding pseudo-management advice [00:42:24].
- **AI for Problem-Solving & Multi-LLM Verification** [00:45:21] — Managing AIs through clear delegation, maintaining a queue of well-scoped problems, and cross-checking answers—demonstrated live by running a structured debate between two LLMs (a skeptical developer on GPT-4o mini vs. Martin Fowler on Gemini Flash) on Agile methodologies [00:50:25].
- **Audience Q&A Highlights**
  - *Emotional Well-Being & Relationships* [00:53:47] — Raising baseline communication and care quality (such as geriatric support and multilingual companionship), alongside current gaps like AI humor.
  - *Environmental Impact of Model Training* [00:57:08] — Balancing high short-term energy usage against the long-term problem-solving upside of AI systems.
  - *AI Agents, AGI & Next Frontiers* [00:58:08] — Distinguishing autonomous tool-using AI agents from AGI, and looking ahead to multimodal assistants, Small Language Models / Edge AI, and LLM-driven enterprise logic layers.
  - *AI Ethics & Safety* [01:03:01] — Building a foundation in responsible AI by studying frontier model release notes (such as OpenAI's o1 safety evaluations) and ongoing copyright/alignment research.

## Part 2: LogicLooM Grand Finale — Finalist Presentations

Thirteen finalist teams presented their end-to-end pipelines, evaluation metrics (ROUGE / BLEU), and live deployed apps for **automated news headline generation** (~3,000 training articles, 1,000 validation, ~450 test samples) [01:10:33]:

- **Data Deers (Debapriyo Saha)** [01:11:38] — Fine-tuned **Gemma 2 9B** (4-bit quantization + LoRA with Alpaca prompting; ROUGE-1: 0.40, ROUGE-L: 0.35) with live demo.
- **Syntax Squad (Team 47 — Hema Rashni & Sudhish Kumar)** [01:20:02] — Overcame Colab GPU limits using mixed-precision training to compare T5-small and **BART** (score ~0.407).
- **Team 50 (Siddharth)** [01:24:56] — Percentile-based length filtering and EDA comparing mT5, ensembles, and **Facebook BART-large** (ROUGE ~0.42) deployed via Hugging Face & Streamlit.
- **AI Transformers (Team 196 — Himanshu, Sayaman & Shivanshu Gupta)** [01:31:06] — Benchmarked **T5-small, T5-base, and T5-large** (ROUGE-L up to 0.34) with a Streamlit/ngrok demo.
- **Team 198 (Satya & Ananya)** [01:39:10] — Fine-tuned **mT5** with custom repetition and length penalties to tighten verbose headlines.
- **Team 257 (Sunny, Rudra & Vineet)** [01:42:15] — Selected a **Helsinki-NLP** model over T5-small and BART, showcasing a fast web demo [02:04:20].
- **Team Gandiv (Team 375)** [01:50:32] — Contrasted verbose decoder-only Qwen 2.5 0.5B outputs against encoder-decoder **T5-base with QLoRA** (1024-token context) hosted on Hugging Face.
- **Byte Beginners (Team 40 — Dhairya, Sreejith & Sashikala)** [01:56:03] — A celebrated three-generation foundational-level team (ages 18, 36, and 65+) progressing from Logistic Regression to mT5 and **T5**, featuring a decoupled **Gradio + Docker** deployment on Hugging Face Spaces.
- **Team 431** [02:06:11] — Fine-tuned **mT5-small** with a cosine-annealing learning rate schedule.
- **Team 9116 (Harsh Kumar)** [02:10:02] — Solo entry fine-tuning **T5** (ROUGE-L ~0.30) with a live Streamlit demo tested on an *Indian Express* article.
- **Vaikunta Vectors (Team 28 — Krish Gupta & Prakarsha Singh)** [02:15:20] — Fine-tuned **Facebook BART-base** with PyTorch DataLoader and gradient accumulation (ROUGE ~0.42).
- **Team 88 (Amanshu Prasad)** [02:20:23] — Solo entry comparing Gemini 1.5 Flash, mT5, mBART-50, and **Helsinki-NLP MarianMT / Opus-MT** translation models (BLEU ~0.34, ROUGE-L ~0.22–0.24) with a Streamlit app.
- **Team 116 (Aryan Singh)** [02:30:29] — Fine-tuned **mBART-50** on Colab Pro T4 GPU with a live headline generation demo.

## Closing Notes

The session concludes with reflections from the **LogicLooM** organizers, Somsubhra and Sayan, on the competition's journey across editions (436 → 639 → 700+ registrations) and open community feedback from participants [02:35:01].
