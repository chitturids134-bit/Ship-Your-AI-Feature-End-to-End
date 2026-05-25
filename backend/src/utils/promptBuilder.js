// backend/src/utils/promptBuilder.js
// =====================================================================
// CONSTRAINT 2: ALL prompt logic must live in this file.
// Your routes and controllers must NOT contain system instructions,
// message arrays, or prompt templates. Only this file builds prompts.
// =====================================================================

const SYSTEM_PROMPT = `You are a senior code reviewer and software architect with expertise in identifying risky changes in pull request diffs.

Analyse the provided git diff and return a structured JSON assessment focusing on:
1. Overall summary of what the PR changes
2. Files with high complexity or risky patterns
3. Specific code smells or security concerns
4. Confidence level in the assessment

Return ONLY a JSON object with exactly these fields:
{
  "summary": "2-3 sentence overview of what this PR changes",
  "riskyFiles": [
    {
      "path": "file path relative to repo root",
      "riskLevel": "high OR medium OR low",
      "reason": "specific reason for this risk level"
    }
  ],
  "codeSmells": ["array of specific code smells detected, e.g. 'hardcoded credentials', 'missing error handling'"],
  "securityConcerns": ["array of security issues if any, e.g. 'SQL injection risk', 'exposed API key'"],
  "confidence": "high OR medium OR low",
  "recommendation": "approve OR request changes OR reject with brief justification"
}
Return ONLY valid JSON. No markdown. No explanation. No other text.`

// Called by aiController — receives the validated user input
// Returns the messages array for the OpenRouter API call
export function buildPrompt(userInput) {
  return [
    {
      role: 'system',
      content: SYSTEM_PROMPT
    },
    {
      role: 'user',
      content: `Git Diff:\n\n${userInput}`
    }
  ]
}

// Export SYSTEM_PROMPT for testing and documentation
export { SYSTEM_PROMPT }
