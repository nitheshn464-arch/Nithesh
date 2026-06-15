// Build deep links into Amazon.in and Flipkart search results.
// We don't have official API access in this build, so we route users into
// the marketplaces' own search using the product brand + name as the query.
// This is the same pattern used by most discovery layers / affiliate sites.

export function amazonSearchUrl(query: string) {
  const q = encodeURIComponent(query.trim());
  return `https://www.amazon.in/s?k=${q}`;
}

export function flipkartSearchUrl(query: string) {
  const q = encodeURIComponent(query.trim());
  return `https://www.flipkart.com/search?q=${q}`;
}

export function openExternal(url: string) {
  if (typeof window === "undefined") return;
  window.open(url, "_blank", "noopener,noreferrer");
}
