#!/usr/bin/env node
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { flatten } from '../lib/flatten.js';
import { findMissingKeys, findPlaceholderMismatches } from '../lib/checks.js';
import { printReport, printFooter } from '../lib/report.js';

function loadJson(path) {
  return JSON.parse(readFileSync(path, 'utf-8'));
}

function main() {
  const dir = process.argv[2];
  if (!dir) {
    console.error('Usage: locale-lint <directory>');
    console.error('Example: locale-lint ./locales');
    process.exit(1);
  }

  const files = readdirSync(dir).filter((f) => f.endsWith('.json'));
  if (files.length < 2) {
    console.error(`Need at least 2 .json files in ${dir} to compare.`);
    process.exit(1);
  }

  const baseFile = files.includes('en.json') ? 'en.json' : [...files].sort()[0];
  const baseFlat = flatten(loadJson(join(dir, baseFile)));
  const baseKeys = Object.keys(baseFlat);

  console.log(`\x1b[2mComparing against base: ${baseFile}\x1b[0m`);

  let totalIssues = 0;

  for (const file of files) {
    if (file === baseFile) continue;

    const compareFlat = flatten(loadJson(join(dir, file)));
    const compareKeys = Object.keys(compareFlat);

    const missingKeys = findMissingKeys(baseKeys, compareKeys);
    const placeholderIssues = findPlaceholderMismatches(baseFlat, compareFlat);

    totalIssues += printReport(file, missingKeys, placeholderIssues);
  }

  printFooter(totalIssues);
  process.exit(totalIssues > 0 ? 1 : 0);
}

main();
