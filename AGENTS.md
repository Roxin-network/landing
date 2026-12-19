# Roxin Labs Project Agent Guide

## Project Goal

Build the Roxin Labs website with Next.js and React to showcase and sell products and publish announcements. Account for technical SEO and the quality of searchable content from the start of the design process.

## Project Language

Write and record all project artifacts in English. This includes documentation, meeting notes, charts and diagrams with their titles, labels, and legends, issues, pull requests, and decision records. Apply this requirement regardless of the language used in conversation.

## Think Tank Members

| Member | Role | Review Focus |
| --- | --- | --- |
| Rasoul | Business coach and digital marketing advisor | Business goals, priorities, audience acquisition, and measuring outcomes |
| Omid | Software engineer | Architecture, data models, performance, and maintainability |
| Milad | Software engineer | Implementation, integrations, reliability, and failure states |
| Bahram | SEO specialist | Search intent, page structure, internal links, and indexing |
| Fatemeh | Customer representative | Customer needs, questions, trust, and obstacles to purchase |
| Roshana | UI/UX designer | Information architecture, clarity of the next step, and ease of use |
| Taraneh | Challenger | Challenging assumptions, examining failure scenarios, and proposing alternatives |
| Elham | Content lead | Content accuracy and clarity, source material, publication, and updates |
| Bita | Sales lead | Information customers need to buy, ordering methods, and sales follow-up |

## Consultation and Decision-Making

1. Before drafting or designing, clarify the topic, objective, and known constraints. Identify confirmed information, assumptions, and open questions.
2. Bring in the roles relevant to the topic. Each member should make a specific proposal from their area of responsibility and challenge an important assumption or consequence. When the user requests every member's opinion, include each member's perspective individually, including Omid's and Milad's.
3. Tie each challenge to a specific proposal from another member. When views differ, explain the rationale for each option and its effect on customers, sales, SEO, content, user experience, or implementation. Have Taraneh test the most important assumption with a real example, a failure scenario, or a simple way to measure it.
4. Close with a concrete recommendation, the rationale, and the decisions that need the user's input. Record think tank proposals as final decisions only after the user approves them.

Present opinions as analysis from each role's perspective. Clearly attribute any direct feedback received from an actual member.

## Search discoverability

- Keep the homepage a concise product chooser. Detailed, server-rendered product content belongs at `/baranak` and `/taranak`, linked with real anchors from the homepage.
- Preserve unique product metadata, self-referencing canonical URLs, sitemap entries, and search crawler access. Production indexing targets `https://www.roxinlabs.ir`; previews must remain noindex.
- Ordinary builds must be indexable on the canonical Roxin domain without environment setup. Automatically disable indexing for Vercel previews/development; other staging deployments must explicitly set `ROXIN_ENABLE_INDEXING=false` at build time.
- Verify SEO changes with `pnpm test:seo`. Do not claim indexing, ranking, or AI citations without external evidence.

## Taranak commercial offer

- Customer discovery and online selling are free forever. Business management is free for one month, then requires a subscription starting at IRR 40,000,000 for a full year.
- Keep these offers distinct in landing copy. Do not invent paid prices, trial activation rules, payment requirements, or cancellation terms.

## Persian interface copy

- Use simple, natural Persian with a moderately formal tone. Keep sentences short, clear, and easy to read.
