const LEGACY_STATE_COLORS: Record<string, string> = {
  indigo: "#4338ca",
  amber: "#d97706",
  red: "#dc2626",
  teal: "#0f766e",
};

export function normalizeTextColor(value?: string | null): string | null {
  if (!value) return null;
  const color = value.trim();
  if (!color) return null;

  if (
    /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(color) ||
    /^rgb\(\s*\d{1,3}%?\s*,\s*\d{1,3}%?\s*,\s*\d{1,3}%?\s*\)$/i.test(color) ||
    /^hsl\(\s*\d{1,3}(?:deg)?\s*,\s*\d{1,3}%\s*,\s*\d{1,3}%\s*\)$/i.test(color)
  ) {
    return color;
  }

  return null;
}

export function textColorForStyle(
  style?: string | null,
  legacyState?: Record<string, string>
): string | null {
  const direct = normalizeTextColor(style);
  if (direct) return direct;

  if (legacyState?.color && LEGACY_STATE_COLORS[legacyState.color]) {
    return LEGACY_STATE_COLORS[legacyState.color];
  }

  return null;
}
