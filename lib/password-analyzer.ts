export type PasswordStrength = "weak" | "fair" | "good" | "strong"

export interface PasswordAnalysis {
  strength: PasswordStrength
  score: number
  hasMinLength: boolean
  hasUppercase: boolean
  hasLowercase: boolean
  hasNumbers: boolean
  hasSpecialChars: boolean
}

export function analyzePassword(password: string): PasswordAnalysis {
  let score = 0

  const hasMinLength = password.length >= 8
  const hasUppercase = /[A-Z]/.test(password)
  const hasLowercase = /[a-z]/.test(password)
  const hasNumbers = /\d/.test(password)
  const hasSpecialChars = /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(password)

  // Length scoring
  if (password.length >= 8) score += 20
  if (password.length >= 12) score += 10
  if (password.length >= 16) score += 10

  // Character type scoring
  if (hasUppercase) score += 15
  if (hasLowercase) score += 15
  if (hasNumbers) score += 15
  if (hasSpecialChars) score += 15

  // Bonus for character variety
  const uniqueChars = new Set(password).size
  if (uniqueChars >= password.length * 0.7) score += 10

  // Cap the score at 100
  score = Math.min(score, 100)

  // Determine strength level
  let strength: PasswordStrength
  if (score < 30) strength = "weak"
  else if (score < 60) strength = "fair"
  else if (score < 80) strength = "good"
  else strength = "strong"

  return {
    strength,
    score,
    hasMinLength,
    hasUppercase,
    hasLowercase,
    hasNumbers,
    hasSpecialChars,
  }
}
