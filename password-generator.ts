export interface PasswordGeneratorOptions {
  length: number
  useUppercase: boolean
  useLowercase: boolean
  useNumbers: boolean
  useSpecialChars: boolean
  excludeAmbiguous: boolean
}

const LOWERCASE = 'abcdefghijklmnopqrstuvwxyz'
const UPPERCASE = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
const NUMBERS = '0123456789'
const SPECIAL = '!@#$%^&*()_+-=[]{}|;:,.<>?'
const AMBIGUOUS = 'il1Lo0O'

export function generatePassword(
  options: PasswordGeneratorOptions
): string {
  let charset = ''

  if (options.useLowercase) {
    charset += options.excludeAmbiguous
      ? LOWERCASE.split('').filter(c => !AMBIGUOUS.includes(c)).join('')
      : LOWERCASE
  }

  if (options.useUppercase) {
    charset += options.excludeAmbiguous
      ? UPPERCASE.split('').filter(c => !AMBIGUOUS.includes(c)).join('')
      : UPPERCASE
  }

  if (options.useNumbers) {
    charset += options.excludeAmbiguous
      ? NUMBERS.split('').filter(c => !AMBIGUOUS.includes(c)).join('')
      : NUMBERS
  }

  if (options.useSpecialChars) {
    charset += SPECIAL
  }

  if (charset.length === 0) {
    charset = LOWERCASE + UPPERCASE + NUMBERS
  }

  let password = ''
  const array = new Uint32Array(options.length)
  crypto.getRandomValues(array)

  for (let i = 0; i < options.length; i++) {
    password += charset[array[i] % charset.length]
  }

  // Ensure at least one character from each selected type
  const requirements: string[] = []

  if (options.useLowercase) {
    const lc = options.excludeAmbiguous
      ? LOWERCASE.split('').filter(c => !AMBIGUOUS.includes(c))
      : LOWERCASE.split('')
    requirements.push(lc[Math.floor(Math.random() * lc.length)])
  }

  if (options.useUppercase) {
    const uc = options.excludeAmbiguous
      ? UPPERCASE.split('').filter(c => !AMBIGUOUS.includes(c))
      : UPPERCASE.split('')
    requirements.push(uc[Math.floor(Math.random() * uc.length)])
  }

  if (options.useNumbers) {
    const nums = options.excludeAmbiguous
      ? NUMBERS.split('').filter(c => !AMBIGUOUS.includes(c))
      : NUMBERS.split('')
    requirements.push(nums[Math.floor(Math.random() * nums.length)])
  }

  if (options.useSpecialChars) {
    requirements.push(SPECIAL[Math.floor(Math.random() * SPECIAL.length)])
  }

  // Shuffle requirements into password
  const passwordArray = password.split('')
  requirements.forEach((req, index) => {
    if (index < passwordArray.length) {
      const randomIndex = Math.floor(Math.random() * passwordArray.length)
      passwordArray[randomIndex] = req
    }
  })

  return passwordArray.join('')
}

export function getDefaultGeneratorOptions(): PasswordGeneratorOptions {
  return {
    length: 16,
    useUppercase: true,
    useLowercase: true,
    useNumbers: true,
    useSpecialChars: true,
    excludeAmbiguous: true,
  }
}
