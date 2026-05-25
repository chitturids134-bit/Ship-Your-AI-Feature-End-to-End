# PR Diff Analyzer

## What Problem This Solves (Required — Personal Statement)
I personally review 15 PRs per week and miss risky changes in large diffs. My AI feature solves this by summarising the diff and flagging files with complexity above a threshold.

## Live URL
Backend: https://pr-diff-analyzer.onrender.com

## Model Used and Why
Model: openai/gpt-4o-mini
Reason: Chosen for cost ($0.15/1M input) and reliable JSON output on structured code analysis tasks.

## Where the API Call Lives
The AI API call is in `backend/src/services/aiService.js` in the `callAI()` function.
The prompt logic is in `backend/src/utils/promptBuilder.js` in `buildPrompt()`.

## Rate Limit
20 requests per user per hour.
Reason: At $0.000405/request, this limits a single user's AI cost to $0.0081 per hour.

## Running Costs
See COST_ESTIMATE.md.
Short version: $6.08/month at 100 users × 5 calls/day.

## Setup
1. cd backend && npm install
2. cp .env.example .env — add OPENROUTER_API_KEY and JWT_SECRET
3. npm start
