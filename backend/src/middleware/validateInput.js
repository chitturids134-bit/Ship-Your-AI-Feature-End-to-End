// backend/src/middleware/validateInput.js
// CONSTRAINT 5: Input validation — length check + at least one content check.

const MAX_INPUT_LENGTH = 5000  // Git diffs can be longer, but still need a limit

export function validateAIInput(req, res, next) {
  const { diff } = req.body

  // Check 1: Content existence
  if (!diff || typeof diff !== 'string' || diff.trim().length === 0) {
    return res.status(400).json({
      error: 'input_required',
      message: 'Git diff is required.'
    })
  }

  // Check 2: Length guard (cost protection)
  if (diff.length > MAX_INPUT_LENGTH) {
    return res.status(400).json({
      error: 'input_too_long',
      limit: MAX_INPUT_LENGTH,
      received: diff.length
    })
  }

  // Check 3: Domain-specific check — must contain diff markers
  const hasDiffMarkers = diff.includes('+') || diff.includes('-') || diff.includes('@@')
  if (!hasDiffMarkers) {
    return res.status(400).json({
      error: 'invalid_diff_format',
      message: 'Input must be a valid git diff containing diff markers (+, -, @@).'
    })
  }

  next()
}
