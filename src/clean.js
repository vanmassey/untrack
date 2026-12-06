const TRACKING_KEYS = new Set([
  "fbclid", "gclid", "dclid", "gbraid", "wbraid", "msclkid", "twclid", "ttclid",
  "mc_cid", "mc_eid", "igshid", "li_fat_id", "vero_conv", "vero_id", "ref_src", "ref_url"
]);

const TRAILING_PUNCTUATION = new Set(".,;:!?");

export function cleanUrl(value) {
  let url;
  try {
    url = new URL(value);
  } catch {
    return value;
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") return value;

  const keys = [...url.searchParams.keys()];
  for (const key of keys) {
    const normalized = key.toLowerCase();
    if (normalized.startsWith("utm_") || TRACKING_KEYS.has(normalized)) {
      url.searchParams.delete(key);
    }
  }
  return url.toString();
}

export function cleanText(text) {
  return text.replace(/https?:\/\/[^\s<>"']+/gi, (match) => {
    const { candidate, punctuation } = splitTrailingPunctuation(match);
    return cleanUrl(candidate) + punctuation;
  });
}

function splitTrailingPunctuation(value) {
  let end = value.length;
  while (end > 0 && TRAILING_PUNCTUATION.has(value[end - 1])) end--;
  let candidate = value.slice(0, end);
  let punctuation = value.slice(end);
  const pairs = { ")": "(", "]": "[", "}": "{" };
  while (pairs[candidate.at(-1)]) {
    const closing = candidate.at(-1);
    const opening = pairs[closing];
    const closeCount = candidate.split(closing).length - 1;
    const openCount = candidate.split(opening).length - 1;
    if (closeCount <= openCount) break;
    punctuation = closing + punctuation;
    candidate = candidate.slice(0, -1);
  }
  return { candidate, punctuation };
}
