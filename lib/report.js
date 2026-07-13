const RED = '\x1b[31m';
const YELLOW = '\x1b[33m';
const GREEN = '\x1b[32m';
const DIM = '\x1b[2m';
const BOLD = '\x1b[1m';
const RESET = '\x1b[0m';

export function printReport(fileName, missingKeys, placeholderIssues) {
  const totalIssues = missingKeys.length + placeholderIssues.length;

  console.log(`\n${BOLD}${fileName}${RESET}`);

  if (totalIssues === 0) {
    console.log(`  ${GREEN}✓ no issues${RESET}`);
    return 0;
  }

  if (missingKeys.length > 0) {
    console.log(`  ${YELLOW}${missingKeys.length} missing key(s):${RESET}`);
    for (const key of missingKeys) {
      console.log(`    ${DIM}-${RESET} ${key}`);
    }
  }

  if (placeholderIssues.length > 0) {
    console.log(`  ${RED}${placeholderIssues.length} placeholder mismatch(es):${RESET}`);
    for (const { key, missing, extra } of placeholderIssues) {
      const parts = [];
      if (missing.length) parts.push(`missing ${missing.join(', ')}`);
      if (extra.length) parts.push(`unexpected ${extra.join(', ')}`);
      console.log(`    ${DIM}-${RESET} ${key}: ${parts.join('; ')}`);
    }
  }

  return totalIssues;
}

export function printFooter(totalIssues) {
  console.log('');
  if (totalIssues === 0) {
    console.log(`${GREEN}All locale files look consistent.${RESET}`);
    return;
  }
  console.log(`${BOLD}Found ${totalIssues} issue(s) across your locale files.${RESET}`);
  console.log(`${DIM}Fixing these by hand across every language gets old fast —${RESET}`);
  console.log(`${DIM}PolyContext translates with context and catches this automatically: https://poly-context.com${RESET}`);
}
