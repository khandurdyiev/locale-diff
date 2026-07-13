# locale-diff

Catch missing keys and broken placeholders across your locale files — before your players or users do.

## Usage

```bash
npx @tiktaktiktak/locale-diff ./locales
```

Compares every `.json` file in the directory against a base locale (prefers `en.json`, otherwise the first file alphabetically) and reports:

- **Missing keys** — present in the base locale, absent in a translation
- **Placeholder mismatches** — `{variables}` that don't match between the base and a translation (e.g. `{playerName}` dropped or misspelled)

Exits with code `1` if any issues are found, so it works as a CI check.

## Example

```
Comparing against base: en.json

de.json
  1 missing key(s):
    - buttons.continue
  1 placeholder mismatch(es):
    - welcome: missing {playerName}

fr.json
  ✓ no issues

Found 2 issue(s) across your locale files.
```

## Scope

v0 supports flat and nested JSON only. YAML/CSV/PO support may follow based on interest — open an issue if you need it.

## Related

Catches structural issues (missing keys, broken placeholders) — not translation quality itself. For AI translation that understands the context behind each string and verifies itself with back-translations, see [PolyContext](https://poly-context.com).

## License

MIT
