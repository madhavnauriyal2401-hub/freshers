const BLOCKED_WORDS = [
  "fuck",
  "shit",
  "bitch",
  "asshole",
  "bastard",
  "slut",
  "whore",
  "chutiya",
  "madarchod",
  "behenchod",
  "bhenchod",
  "gandu",
  "randi",
  "harami",
  "saala kutta",
  "kutte",
];

export function containsProfanity(text) {
  const normalized = text.toLowerCase();
  return BLOCKED_WORDS.some((word) => normalized.includes(word));
}
