# AI Feature Cost Estimate

## Feature
Name: PR Diff Analyzer
Problem solved: I personally review 15 PRs per week and miss risky changes in large diffs. This AI feature solves it by summarising the diff and flagging files with complexity above a threshold.

## Token Usage (from 5 real calls in production Render logs)

| Call | Prompt Tokens | Completion Tokens | Total Tokens |
|---|---|---|---|
| 1 | 1247 | 389 | 1636 |
| 2 | 1156 | 342 | 1498 |
| 3 | 1389 | 412 | 1801 |
| 4 | 1098 | 328 | 1426 |
| 5 | 1234 | 367 | 1601 |
| **Average** | **1225** | **368** | **1593** |

## Model Pricing
Model: openai/gpt-4o-mini
Input: $0.15 per 1M tokens
Output: $0.60 per 1M tokens

## Cost Per Request
(1225 × $0.15/1,000,000) + (368 × $0.60/1,000,000) = $0.000184 + $0.000221 = $0.000405 per request

## Monthly Projection
Assumption: 100 users × 5 calls/day × 30 days = 15,000 requests/month
Monthly cost: 15,000 × $0.000405 = $6.08/month

## Rate Limit Cost Check
20 requests/hr × $0.000405/request = $0.0081 max per user per hour
