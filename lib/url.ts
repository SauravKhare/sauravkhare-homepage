export function safeHref(value?: string | null): string | null {
  if (!value) return null;
  const href = value.trim();
  if (!href) return null;

  if (href.startsWith("//")) return null;
  if (href.startsWith("/") || href.startsWith("#")) return href;
  if (/^https:\/\//i.test(href)) return href;
  if (/^mailto:/i.test(href)) return href;

  return null;
}

export function safeExternalUrl(value?: string | null): string | null {
  if (!value) return null;
  const href = value.trim();
  if (!/^https:\/\//i.test(href) || href.startsWith("//")) return null;
  try {
    const url = new URL(href);
    return url.protocol === "https:" ? url.toString() : null;
  } catch {
    return null;
  }
}

export function safeMetadataUrl(value?: string | null): string | null {
  if (!value) return null;
  const url = value.trim();
  if (!url) return null;
  if (url.startsWith("/") && !url.startsWith("//")) return url;
  if (!/^https:\/\//i.test(url)) return null;
  try {
    return new URL(url).toString();
  } catch {
    return null;
  }
}

export function safeEmail(value?: string | null): string | null {
  if (!value) return null;
  const email = value.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return null;
  return email;
}
