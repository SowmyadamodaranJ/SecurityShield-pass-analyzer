import zxcvbn from 'zxcvbn'

export interface PasswordAnalysis {
  password: string
  score: number // 0-4
  strength: 'Very Weak' | 'Weak' | 'Fair' | 'Strong' | 'Very Strong'
  entropy: number
  crackTimeSeconds: number
  crackTimeDisplay: string
  feedback: string[]
  improvements: string[]
  timeEstimate: string
}

export function analyzePassword(password: string): PasswordAnalysis {
  if (!password) {
    return {
      password: '',
      score: 0,
      strength: 'Very Weak',
      entropy: 0,
      crackTimeSeconds: 0,
      crackTimeDisplay: 'instant',
      feedback: ['Password is empty'],
      improvements: ['Enter a password to analyze'],
      timeEstimate: 'instant',
    }
  }

  const result = zxcvbn(password)
  const scoreMap = [
    'Very Weak',
    'Weak',
    'Fair',
    'Strong',
    'Very Strong',
  ] as const

  // Calculate entropy
  const charSetSize = calculateCharsetSize(password)
  const entropy = Math.log2(Math.pow(charSetSize, password.length))

  // Format crack time
  const crackTimeSeconds = estimateCrackTime(entropy)
  const crackTimeDisplay = formatCrackTime(crackTimeSeconds)
  const timeEstimate = formatTimeEstimate(crackTimeSeconds)

  // Gather feedback and improvements
  const feedback = result.feedback.warning
    ? [result.feedback.warning]
    : ['Password meets basic requirements']

  const improvements = result.feedback.suggestions || []

  return {
    password,
    score: result.score,
    strength: scoreMap[result.score] || 'Very Weak',
    entropy: Math.round(entropy * 100) / 100,
    crackTimeSeconds,
    crackTimeDisplay,
    feedback,
    improvements,
    timeEstimate,
  }
}

function calculateCharsetSize(password: string): number {
  let size = 0
  if (/[a-z]/.test(password)) size += 26
  if (/[A-Z]/.test(password)) size += 26
  if (/[0-9]/.test(password)) size += 10
  if (/[^a-zA-Z0-9]/.test(password)) size += 32
  return Math.max(size, 2)
}

function estimateCrackTime(entropy: number): number {
  // Assuming 1 billion guesses per second
  const guessesPerSecond = 1e9
  const totalGuesses = Math.pow(2, entropy)
  return totalGuesses / (2 * guessesPerSecond)
}

export function formatCrackTime(seconds: number): string {
  if (seconds < 1) return 'instant'
  if (seconds < 60) return `${Math.round(seconds)} seconds`
  if (seconds < 3600) return `${Math.round(seconds / 60)} minutes`
  if (seconds < 86400) return `${Math.round(seconds / 3600)} hours`
  if (seconds < 2592000) return `${Math.round(seconds / 86400)} days`
  if (seconds < 31536000) return `${Math.round(seconds / 2592000)} months`
  return `${Math.round(seconds / 31536000)} years`
}

export function formatTimeEstimate(seconds: number): string {
  if (seconds < 1) return 'Instantly crackable'
  if (seconds < 60) return 'Less than a minute'
  if (seconds < 3600) return 'Less than an hour'
  if (seconds < 86400) return 'Less than a day'
  if (seconds < 31536000) return 'Years to crack'
  return 'Centuries to crack'
}

export function getStrengthColor(
  score: number
): 'bg-red-500' | 'bg-orange-500' | 'bg-yellow-500' | 'bg-cyan-500' | 'bg-green-500' {
  switch (score) {
    case 0:
      return 'bg-red-500'
    case 1:
      return 'bg-orange-500'
    case 2:
      return 'bg-yellow-500'
    case 3:
      return 'bg-cyan-500'
    case 4:
      return 'bg-green-500'
    default:
      return 'bg-red-500'
  }
}

export function getStrengthGlowClass(score: number): string {
  switch (score) {
    case 0:
      return 'shadow-lg shadow-red-500/50'
    case 1:
      return 'shadow-lg shadow-orange-500/50'
    case 2:
      return 'shadow-lg shadow-yellow-500/50'
    case 3:
      return 'shadow-lg shadow-cyan-500/50'
    case 4:
      return 'shadow-lg shadow-green-500/50'
    default:
      return 'shadow-lg shadow-red-500/50'
  }
}
