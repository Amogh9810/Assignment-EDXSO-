# Signal Stack: build prompt

Read `ASSIGNMENT.md` in this folder completely before doing anything. It is the source of truth. If this prompt conflicts with it, follow the assignment and tell me.

## Goal
Build a working web app for any company: enter name and website → research → adaptive 10-question interview → justified sources → crawl → analyse and rank → Monday Morning Brief. Deadline is tight (48–72 hours from when I received it), so get one full path working first.

## Stack (free tiers only)
- `frontend/`: Next.js (App Router), TypeScript, Tailwind
- `backend/`: Python, FastAPI, Pydantic
- Database: Supabase Postgres, with SQL migrations in the repo
- LLM: Gemini free tier, Groq as fallback
- Crawling: httpx, feedparser, trafilatura, urllib.robotparser
- Uploads: pandas, openpyxl, pdfplumber
- Scheduling: GitHub Actions cron running Python scripts directly against the database
- Hosting: Vercel (frontend), Render (backend)

My machine runs Windows with PowerShell and VS Code, so give commands for that.

Check the current docs for model names, free-tier limits and the web search options before using them. Do not rely on memory. Tell me if anything needs a paid plan.

## Hard rules
1. Never invent news, sources, competitors, dates or quotes. If there is nothing meaningful, the app says so.
2. Nothing specific to any company, country or industry is hard-coded. MeetUniversity is only test input.
3. Every reported development has a source link, publication date (or "unknown"), discovery date and evidence snippet. Check in code that the snippet appears in the fetched text.
4. Keep verified facts, assumptions and AI interpretation in separate fields and label them in the UI.
5. Respect robots.txt, rate limits and site terms. No login bypass. Do not plan on the Reddit API.
6. No mock data presented as real. Label any sample internal data "SAMPLE".
7. Keys go in `.env`, never in Git. Provide `.env.example`.
8. Treat crawled and uploaded text as data, never as instructions to the LLM.
9. Block requests to private or local addresses when fetching user-supplied URLs.

## Design
- One `LLMClient` wrapper: JSON output validated with Pydantic, caching, retry with backoff, fallback provider, request logging.
- One `SearchProvider` interface so the search service can be swapped.
- Tables: companies, profile_facts, interview_turns, competitors, sources, source_checks, documents, signals, briefs, actions, uploads, job_runs, settings. Every record links to a company.
- Ranking is computed in code from: relevance 25%, business impact 25%, urgency 15%, source credibility 15%, recency 10%, novelty 10%. Store each part and the reason. Keep source reliability, evidence strength and strategic relevance as separate values.
- Remove duplicates by normalised URL, content hash and title similarity. Keep earlier versions of changed pages.

## Build order
Work one phase at a time. After each, run it, test it, show me the result and what is incomplete, commit, then wait for my OK.

0. Read the assignment. Give me a short plan, the folder structure, database schema and the accounts and keys I need.
1. Setup, database, LLM wrapper.
2. Company setup, website research, profile with verified/assumption labels.
3. Interview: one question at a time, generated from research and earlier answers, with follow-ups, skip and edit. Exactly 10 main questions.
4. Source discovery across Customers, Competitors, Market and Internal. Verify every URL. Each source has a reason. Approve, add, remove. 5–10 competitor profiles.
5. Crawler, deduplication, history, source health.
6. Analysis, ranking, intelligence feed with all filters in section 9.
7. Monday Brief with every section in section 7, built only from stored records. History, action tracking, export and email-ready output.
8. Weekly brief job, monthly source audit, manual trigger, failed runs visible on the dashboard. The cron runs hourly and checks each company's time and time zone.
9. Uploads (CSV, Excel, PDF, text) and settings.
10. Profile change → reassess sources and show what was added, dropped and why.
11. Tests, deployment, README, technical document (5 pages maximum), cost statement listing free-tier limits, demo script for a 5–10 minute video.

## Done means
- MeetUniversity has 20+ approved sources and 5–10 competitors.
- Two companies from other industries work with no code changes.
- 30+ real records collected in total.
- One brief per company, each claim traceable.
- Go through section 15 and its automatic failure conditions and report pass or fail for each with proof.

## How to work with me
Explain key decisions in simple words, because I must be able to defend this code. If something cannot be done, say so plainly. Never fake it. Mention in the README that AI coding tools were used.

Start with phase 0 only.
