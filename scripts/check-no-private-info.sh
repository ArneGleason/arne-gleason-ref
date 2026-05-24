#!/usr/bin/env sh
set -eu

paths="site/content site/data README.md"

fail() {
  echo "Privacy check failed:" >&2
  cat "$1" >&2
  exit 1
}

tmp="$(mktemp)"
trap 'rm -f "$tmp"' EXIT

# Email addresses are allowed only when they use reserved placeholder domains.
if grep -RInE '[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}' $paths | grep -vE '(@example\.(invalid|com|org|net)\b|arngleason@gmail\.com\b)' > "$tmp"; then
  fail "$tmp"
fi

# North American phone-number-like values should not appear in public content.
if grep -RInE '(\+?1[-. ]*)?(\([2-9][0-9]{2}\)|[2-9][0-9]{2})[-. ][0-9]{3}[-. ][0-9]{4}' $paths > "$tmp"; then
  fail "$tmp"
fi

# Do not add explicit private data fields to public content.
if grep -RInE '\b(home address|street address|phone number|date of birth|birth date|private email|social security|passport)\b\s*:' $paths > "$tmp"; then
  fail "$tmp"
fi

echo "Privacy check passed."
