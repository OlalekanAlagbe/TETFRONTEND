/**
 * Password rules, shared by register and reset so the two screens can't
 * disagree about what counts as acceptable.
 *
 * mock: `breachedPasswords` is a five-item list standing in for a real breach
 * check. A production app sends the first five characters of the password's
 * SHA-1 hash to Have I Been Pwned's range API and compares suffixes locally,
 * so the password itself never leaves the browser — the reason that state
 * exists in the design at all.
 */

const breachedPasswords = ['password123', 'qwerty12345', 'letmein2026', 'greatgod123', 'iloveyou1']

export const PASSWORD_RULE = 'Use at least 10 characters, with a number and a symbol.'

/** Returns an error string, or null when the password is acceptable. */
export function checkPassword(password) {
  if (breachedPasswords.includes(password.toLowerCase())) {
    return 'This password has appeared in a known data breach. Choose a different one.'
  }

  const longEnough = password.length >= 10
  const hasNumber = /\d/.test(password)
  const hasSymbol = /[^A-Za-z0-9]/.test(password)

  if (!longEnough || !hasNumber || !hasSymbol) return PASSWORD_RULE

  return null
}

/** 0–3, for the strength meter. Deliberately coarse: it's a hint, not a score. */
export function passwordStrength(password) {
  if (!password) return 0
  let score = 0
  if (password.length >= 10) score++
  if (/\d/.test(password) && /[^A-Za-z0-9]/.test(password)) score++
  if (password.length >= 16) score++
  return score
}
