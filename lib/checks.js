const PLACEHOLDER_RE = /\{[^}]+\}/g;

function extractPlaceholders(str) {
  if (typeof str !== 'string') return new Set();
  return new Set(str.match(PLACEHOLDER_RE) || []);
}

export function findMissingKeys(baseKeys, compareKeys) {
  const compareSet = new Set(compareKeys);
  return baseKeys.filter((key) => !compareSet.has(key));
}

export function findPlaceholderMismatches(base, compare) {
  const issues = [];
  for (const key of Object.keys(base)) {
    if (!(key in compare)) continue;

    const basePlaceholders = extractPlaceholders(base[key]);
    const comparePlaceholders = extractPlaceholders(compare[key]);
    const missing = [...basePlaceholders].filter((p) => !comparePlaceholders.has(p));
    const extra = [...comparePlaceholders].filter((p) => !basePlaceholders.has(p));

    if (missing.length > 0 || extra.length > 0) {
      issues.push({ key, missing, extra });
    }
  }
  return issues;
}
