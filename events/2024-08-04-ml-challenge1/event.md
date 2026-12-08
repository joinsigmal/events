---
title: "ML Challenge 1.0"
summary: "A week-long hands-on NLP competition bringing together 342 participants across 183 teams to tackle Malayalam fake news detection and AI-generated text detection."
category: Competition
mode: virtual
start: 2024-08-04 00:00
end: 2024-08-07 00:00
timezone: Asia/Kolkata
registration_url: https://example.com
meeting_link: https://meet.google.com
audience:
  - Beginners
  - AI/ML enthusiasts
tags: [NLP]
banner: poster.png
organizer: joinsigmal
posted_by: joinsigmal
---

## About the Challenge

The inaugural ML Challenge opened the hands-on machine learning experience of the **LogicLooM** series to all IIT Madras BS (Data Science and Electronic Systems) students across Foundation, Diploma, and Degree levels. Designed to mirror conference shared tasks while staying beginner-friendly through **live mentor sessions** and curated resources, the challenge saw **342 participants across 183 teams** (56 in Track 1 and 127 in Track 2), with **18 finalist teams** (6 in Track 1 and 12 in Track 2)—including Foundation-level beginners—presenting their systems at the finale.

[Event Archives](https://joinsigmal.github.io/ml-challenge/)

## Problem Tracks

Teams of up to **3 members** (or approved solo participants) competed in one of two NLP classification tracks:

- **Track 1 — Fake News Detection in Dravidian Languages (Malayalam):** A 5-class classification task categorizing Malayalam news headlines and comments by degree of truthfulness (*False, Mostly False, Partly False, Half True, Mostly True*). Featured ~1,535 training samples with severe class imbalance (including a single *Mostly True* instance).
- **Track 2 — AI-Generated Text Detection in Articles (English):** A binary classification task distinguishing human-written articles from LLM-generated text (~500 training articles: 386 human-written, 114 AI-generated; ~517 test articles).

## Schedule

| Date | Milestone | Details |
| --- | --- | --- |
| 26 Jul 2024 | Open Orientation Session | Walkthrough of tracks, rules, team formation, and beginner FAQs |
| 30 Jul 2024 | Registration Deadline | Team formation (up to 3 members) and track selection closed |
| 4 Aug 2024 | Train Data Release | Training datasets, detailed problem statements, task rules, and resources released (no separate validation split; teams created their own) |
| 6 Aug 2024 | Doubt-Clearing & Mentor Sessions | Problem statement Q&A followed by mentor assistance sessions during training |
| 7 Aug 2024 | Unlabelled Test Set Release | Test data released without ground-truth labels for inference |
| 8–9 Aug 2024 | Run & Code Submissions | Up to 3 CSV prediction runs per team on the automated portal, plus mandatory code submission via Google Form |
| 10 Aug 2024 | Leaderboard Release | Automated `(Macro F1, Accuracy)` rankings published |
| 11 Aug 2024 | Finale & System Showcase | Top finalist presentations judged by Mr. Piyush Wairale, address by Ms. Kothai SK, and winner declaration |

## Evaluation & Recognition

- **Leaderboard Ranking:** Scored as `(Macro F1, Accuracy)` using each team's best run out of 3—prioritizing Macro F1, followed by Accuracy, and then smaller team size as tie-breakers.
- **Finale Judging Rubric:** Finalist system presentations were judged on *Novelty, Technical Accuracy, Clarity & Organization, Model Performance, Visual & Aesthetic Quality,* and *Engagement & Delivery*.


## Finale Winners & Top Leaderboard Highlights

### Declared Winners (System Showcase)

- **Track 1 Winner:** **Kartik Agrawal** (`T11017` — macF1: `0.419`, Acc: `0.765`) — Fine-tuned **GPT-4o mini** with 17-language back-translation and stratified augmentation.
- **Track 2 — 1st Place:** **Gaurav Singh & Sakshi** (`T22094` — macF1: `0.863`, Acc: `0.950`) — **RoBERTa** with SMOTE, dynamic class weights, and Optuna hyperparameter tuning.
- **Track 2 — 2nd Place:** **Siddharth Roy & Sarfraz Ahmed** (`T22121` — macF1: `0.892`, Acc: `0.954`) — Fine-tuned **BERT** with early stopping plus a live web demo.
- **Track 2 — 3rd Place:** **Saminathan C, Vanchit Visanth M S & Sahishnuram S** (`T32019` — macF1: `0.922`, Acc: `0.969`) — Fine-tuned **BERT** with `ftfy` cleaning and a prototype PDF highlighter for AI-generated passages.

### Top Leaderboard Scores (MLC 1.0)

| Track | Team ID | Participants | Macro F1 | Accuracy |
| --- | --- | --- | --- | --- |
| Track 1 | T11017 | Kartik Agrawal | 0.419 | 0.765 |
| Track 1 | T21154 | Keshari Nath Chaudhary, Pratiksha Naik | 0.405 | 0.871 |
| Track 1 | T21166 | Shaikh Gufran Jabbar, Sukanya S | 0.400 | 0.841 |
| Track 2 | T22104 | Sai Ruthvik, Shankha Subhra Saha | 0.963 | 0.986 |
| Track 2 | T22082 | Parashmani Datta, Athish Sivakumaran | 0.956 | 0.983 |
| Track 2 | T12173 | Darshan Kumar *(Foundation solo, 6-model ensemble)* | 0.951 | 0.983 |

## Video Resources

- **Orientation Session (Open Session):** [Watch](https://www.youtube.com/watch?v=rHPTai225V4)
- **Finale — Winner Announcement & System Showcase:** [Watch](https://www.youtube.com/watch?v=MCmgfA7kQkg)

_Disclaimer: The session summary for all archived past events is generated by Gemini._
