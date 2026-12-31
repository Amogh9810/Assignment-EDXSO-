# Signal Stack: Company Intelligence & Executive Briefing Engine

Enter a company and its website. Signal Stack researches it, interviews the founder with 10 adaptive questions, suggests sources, monitors the approved ones and produces a Monday Morning Brief.

Built for the EDXSO AI Engineer Intern Assignment 1.
- [Watch the demo video](https://drive.google.com/file/d/1dOiXq8OtIrVku4S61rJoWM3rvyxdBIiC/view?usp=sharing)

## Screenshots

### Company profile
![Company profile](evidence/01-profile.png)

### Adaptive interview
![Adaptive interview](evidence/02-interview.png)

### Sources
![Sources](evidence/03-sources.png)

### Intelligence feed
![Intelligence feed](evidence/04-feed.png)

### Monday Brief
![Monday Brief](evidence/05-brief.png)

### Source reassessment
![Source reassessment](evidence/06-reassessment.png)


<table>
  <tr>
    <td><a href="evidence/ss1.png"><img src="evidence/ss1.png" alt="Screenshot 1" width="100%"></a></td>
    <td><a href="evidence/ss2.png"><img src="evidence/ss2.png" alt="Screenshot 2" width="100%"></a></td>
    <td><a href="evidence/ss3.png"><img src="evidence/ss3.png" alt="Screenshot 3" width="100%"></a></td>
  </tr>
  <tr>
    <td><a href="evidence/ss4.png"><img src="evidence/ss4.png" alt="Screenshot 4" width="100%"></a></td>
  </tr>
</table>

Click any image to view it full size.

- [Watch the demo video](https://drive.google.com/file/d/1dOiXq8OtIrVku4S61rJoWM3rvyxdBIiC/view?usp=sharing)



## Features
- Website research with verified facts separated from assumptions
- 10-question interview, one topic each, using earlier answers; skip and edit supported
- Source suggestions for Customers, Competitors and Market, with a reason for each
- Manual add, approve and remove of sources
- Crawler with robots.txt checks, history and duplicate removal
- CSV, XLSX, PDF and TXT uploads for internal intelligence
- Ranked intelligence feed with filters and evidence links
- Monday Brief with history, download, email-ready file and action tracking
- Weekly brief, scheduled source checks and monthly source audit
- Source reassessment when the business context changes

## Tech stack
Next.js, TypeScript and Tailwind (frontend); Python and FastAPI (backend); SQLite (database); Gemini API with optional Groq fallback (AI).

## Setup (Windows PowerShell)
Requirements: Python 3.11+, Node.js 18+, a free Gemini API key.

1. Create your settings file in the project root:

       Copy-Item .env.example .env

   Add `GEMINI_API_KEY`. `GROQ_API_KEY` is optional.

2. Start the backend:

       cd backend
       python -m venv venv
       .\venv\Scripts\Activate.ps1
       pip install -r requirements.txt
       uvicorn app.main:app

3. In a second terminal, start the frontend:

       cd frontend
       npm install
       npm run dev

4. Open http://localhost:3000

The database (`signal.db`) is created automatically. All records are stored in one table, `rec(id, kind, cid, at, data)`, with JSON data.

## Usage
1. Enter the company name and website.
2. Answer the 10 interview questions.
3. Click **Find sources**, review each link and approve the relevant ones.
4. Click **Crawl now**, then **Create brief**.
5. Optionally upload internal files, change settings or reassess sources.

## Ranking
Relevance 25%, business impact 25%, urgency 15%, source credibility 15%, recency 10%, novelty 10%. The AI scores each factor and the total is calculated in code. A finding is dropped if its quoted evidence is not in the collected text. This does not prove the event is true.

## Scheduling
The backend checks hourly while it is running, using each company's time zone and settings.

## Reports and evidence
- Sample briefs: `reports/`
- Screenshots: `evidence/`
- Demo video: <add link>
- More detail: `TECHNICAL.md` and `COSTS.md`

## Known limitations
- No working customer forum source; the public forums tried could not be crawled.
- Internal findings in the demo come from SAMPLE data.
- Interview answers for MeetUniversity are assumed for the demo.
- Sources are AI-suggested and load-checked, not found through a search engine.
- Competitor profiles contain only a name, reason and page title.
- Only exact duplicate content is removed.
- A normal web page is reported only when it changes after the first visit.
- Free AI tiers have rate limits and can be temporarily unavailable.

## Deployment
Not deployed. The app has no login and uses a local SQLite database, so it is meant to be run locally using the steps above. Do not upload confidential data.

## AI assistance
AI coding tools were used to build this project.
