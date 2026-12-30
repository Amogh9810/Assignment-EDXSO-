# Technical documentation

## Architecture
Next.js page -> FastAPI -> SQLite (one JSON record table: company, source, doc, signal, brief, action, run). Gemini, with optional Groq fallback.

## Source discovery
The website (home plus up to 4 key pages) builds a profile split into verified and assumptions. With the interview answers, the model suggests Customers, Competitors and Market sources. Only URLs that load and allow crawling are kept, and a person approves them. Internal intelligence comes from uploads. Limit: suggestions come from the model, not a search engine.

## Crawling
RSS (5 latest entries) or page text. robots.txt is checked, private addresses are blocked, requests are delayed. Exact duplicates are removed by content hash; changed content is stored as a new record.

## Analysis and ranking
Score = relevance 25%, impact 25%, urgency 15%, credibility 15%, recency 10%, novelty 10%, computed in code. Source reliability, evidence strength and relevance are also shown separately. A signal is dropped unless its quote appears in the fetched text. This does not prove the event is true.

## Scheduling
A background thread checks hourly: source monitoring, weekly brief, monthly audit, in each company's time zone. It runs only while the backend runs.

## Reliability and limits
AI calls retry and report provider errors. Failed jobs are recorded and shown. No login: run locally. No title-similarity dedupe. Competitor profiles are limited to name, reason and page title.
