export type PasswordRule = {
  id: string;
  label: string;
  test: (password: string) => boolean;
};

export type RuleResult = PasswordRule & { passed: boolean };

export type StrengthEstimate = {
  entropyBits: number;
  crackTimeLabel: string;
  patternWarnings: string[];
};

export const DEFAULT_RULES: PasswordRule[] = [
  { id: "length", label: "At least 8 characters", test: v => v.length >= 8 },
  { id: "uppercase", label: "One uppercase letter (A-Z)", test: v => /[A-Z]/.test(v) },
  { id: "lowercase", label: "One lowercase letter (a-z)", test: v => /[a-z]/.test(v) },
  { id: "number", label: "One number (0-9)", test: v => /\d/.test(v) },
  { id: "special", label: "One special character (!@#$...)", test: v => /[^A-Za-z0-9]/.test(v) }
];

export function evaluatePassword(
  password: string,
  rules: PasswordRule[] = DEFAULT_RULES
): RuleResult[] {
  return rules.map(rule => ({
    ...rule,
    passed: password.length > 0 && rule.test(password)
  }));
}

export function getStrength(passed: number, total: number) {
  if (total <= 0 || passed <= 0) return { label: "Not started", level: 0, percent: 0 };
  const percent = Math.round((passed / total) * 100);
  if (passed === total) return { label: "Strong", level: 4, percent };
  if (passed >= Math.ceil(total * 0.6)) return { label: "Good", level: 3, percent };
  if (passed >= Math.ceil(total * 0.4)) return { label: "Fair", level: 2, percent };
  return { label: "Weak", level: 1, percent };
}

function getCharacterPoolSize(password: string): number {
  let pool = 0;
  if (/[a-z]/.test(password)) pool += 26;
  if (/[A-Z]/.test(password)) pool += 26;
  if (/\d/.test(password)) pool += 10;
  if (/[^A-Za-z0-9]/.test(password)) pool += 32;
  return pool;
}

function formatCrackTimeFromGuesses(expectedGuesses: number): string {
  const guessesPerSecond = 1e9; // 1 billion guesses/sec heuristic
  const seconds = expectedGuesses / guessesPerSecond;

  if (seconds < 1) return "Instant (< 1 sec)";
  if (seconds < 60) return `${Math.max(1, Math.round(seconds))} sec`;
  const minutes = seconds / 60;
  if (minutes < 60) return `${Math.round(minutes)} min`;
  const hours = minutes / 60;
  if (hours < 24) return `${Math.round(hours)} hr`;
  const days = hours / 24;
  if (days < 365) return `${Math.round(days)} days`;
  const years = days / 365.25;
  if (years < 1000) return `${Math.round(years)} years`;
  if (years < 1e6) return `${Math.round(years / 1000)}k years`;
  if (years < 1e9) return `${Math.round(years / 1e6)}M years`;
  return "Centuries+";
}

export function analyzePasswordSecurity(password: string): StrengthEstimate {
  if (!password) {
    return { entropyBits: 0, crackTimeLabel: "—", patternWarnings: [] };
  }

  const poolSize = getCharacterPoolSize(password);
  const rawEntropy =
    poolSize > 0 ? password.length * Math.log2(poolSize) : password.length * Math.log2(26);

  const patternWarnings: string[] = [];
  const lower = password.toLowerCase();

  if (/(.)\1{2,}/.test(password)) {
    patternWarnings.push("Repeated characters detected");
  }
  if (/(0123|1234|2345|3456|4567|5678|6789|abcd|bcde|cdef|qwerty|asdf)/i.test(lower)) {
    patternWarnings.push("Sequential or keyboard pattern detected");
  }
  if (/(password|admin|welcome|letmein|passw0rd|123456)/i.test(lower)) {
    patternWarnings.push("Common password word detected");
  }

  const penaltyFactor = patternWarnings.length > 0 ? Math.pow(0.25, patternWarnings.length) : 1;
  const entropyBits = Math.max(0, Math.round(rawEntropy * penaltyFactor));
  const expectedGuesses = Math.pow(2, entropyBits) / 2;

  return {
    entropyBits,
    crackTimeLabel: formatCrackTimeFromGuesses(expectedGuesses),
    patternWarnings
  };
}

const UPPER_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ";
const LOWER_CHARS = "abcdefghijkmnopqrstuvwxyz";
const DIGIT_CHARS = "23456789";
const SPECIAL_CHARS = "!@#$%^&*_-+=";
const ALL_CHARS = UPPER_CHARS + LOWER_CHARS + DIGIT_CHARS + SPECIAL_CHARS;

function randomInt(maxExclusive: number): number {
  const array = new Uint32Array(1);
  const limit = Math.floor(0xffffffff / maxExclusive) * maxExclusive;
  let value = 0;
  do {
    crypto.getRandomValues(array);
    value = array[0];
  } while (value >= limit);
  return value % maxExclusive;
}

export function generateStrongPassword(rules: PasswordRule[] = DEFAULT_RULES, length = 14): string {
  const targetLength = Math.max(length, 12);
  const chars: string[] = [];

  const rulePools: Record<string, string> = {
    uppercase: UPPER_CHARS,
    lowercase: LOWER_CHARS,
    number: DIGIT_CHARS,
    special: SPECIAL_CHARS
  };

  for (const rule of rules) {
    const pool = rulePools[rule.id];
    if (pool) {
      chars.push(pool[randomInt(pool.length)]);
    }
  }

  while (chars.length < targetLength) {
    chars.push(ALL_CHARS[randomInt(ALL_CHARS.length)]);
  }

  // Fisher-Yates shuffle
  for (let i = chars.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }

  let candidate = chars.join("");
  if (rules.length > 0) {
    let attempts = 0;
    while (evaluatePassword(candidate, rules).some(r => !r.passed) && attempts < 20) {
      for (let i = candidate.length - 1; i > 0; i--) {
        const j = randomInt(i + 1);
        const arr = candidate.split("");
        [arr[i], arr[j]] = [arr[j], arr[i]];
        candidate = arr.join("");
      }
      attempts++;
    }
  }

  return candidate;
}