import type { Provider } from "../providers";

export type SortMode = "recommended" | "name" | "readiness";

export type ProviderFilters = {
  market: string;
  currency: string;
  gameType: string;
  tag: string;
};

export const defaultFilters: ProviderFilters = {
  market: "All",
  currency: "All",
  gameType: "All",
  tag: "All",
};

export function uniqueValues(values: string[][]) {
  return Array.from(new Set(values.flat().filter(Boolean))).sort((a, b) => a.localeCompare(b));
}

export function cleanText(value?: string) {
  return value?.trim() || "Not available yet.";
}

export function providerSearchText(provider: Provider) {
  return [
    provider.name,
    provider.summary,
    provider.storytelling,
    provider.category,
    provider.bestFor,
    provider.risk,
    provider.commercialNotes,
    provider.costNotes,
    provider.priority,
    provider.integrationStatus,
    provider.pushPriority,
    provider.commercialFit,
    provider.markets.join(" "),
    provider.currencies.join(" "),
    provider.languages.join(" "),
    provider.gameTypes.join(" "),
    provider.tags.join(" "),
    provider.promoCapabilities?.promoNotes,
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
}

export function providerScore(provider: Provider, query: string) {
  let score = 0;

  if (provider.priority === "Tier 1") score += 35;
  if (provider.priority === "Tier 2") score += 22;
  if (provider.commercialFit === "Premium") score += 10;
  if (provider.commercialFit === "Strong") score += 7;
  if (provider.integrationStatus === "Live") score += 14;
  if (provider.integrationStatus === "Ready") score += 9;
  if (provider.pushPriority === "Push") score += 12;

  score += Math.min(provider.launchReadiness || 0, 100) / 4;
  score += Math.min(provider.qtechMarginScore || 0, 100) / 6;

  const text = providerSearchText(provider);
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);

  terms.forEach((term) => {
    if (provider.name.toLowerCase().includes(term)) score += 28;
    if (provider.category.toLowerCase().includes(term)) score += 15;
    if (provider.tags.join(" ").toLowerCase().includes(term)) score += 14;
    if (provider.markets.join(" ").toLowerCase().includes(term)) score += 13;
    if (provider.gameTypes.join(" ").toLowerCase().includes(term)) score += 12;
    if (text.includes(term)) score += 5;
  });

  return Math.min(99, Math.max(1, Math.round(score)));
}

function matchesFilter(value: string, list: string[]) {
  return value === "All" || list.includes(value);
}

export function filterProviders({
  providers,
  query,
  filters,
  sortMode,
}: {
  providers: Provider[];
  query: string;
  filters: ProviderFilters;
  sortMode: SortMode;
}) {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);

  return providers
    .filter((provider) => {
      const text = providerSearchText(provider);
      const queryMatch = terms.every((term) => text.includes(term));

      return (
        queryMatch &&
        matchesFilter(filters.market, provider.markets) &&
        matchesFilter(filters.currency, provider.currencies) &&
        matchesFilter(filters.gameType, provider.gameTypes) &&
        matchesFilter(filters.tag, provider.tags)
      );
    })
    .sort((a, b) => {
      if (sortMode === "name") return a.name.localeCompare(b.name);
      if (sortMode === "readiness") return b.launchReadiness - a.launchReadiness;
      return providerScore(b, query) - providerScore(a, query);
    });
}

export function makePitch(providersToPitch: Provider[]) {
  if (!providersToPitch.length) {
    return "Add providers to the shortlist to generate a sales-ready recommendation.";
  }

  const names = providersToPitch.map((provider) => provider.name).join(", ");
  const coverage = uniqueValues(providersToPitch.map((provider) => provider.markets)).slice(0, 7).join(", ");
  const strengths = providersToPitch
    .slice(0, 6)
    .map((provider) => `- ${provider.name}: ${provider.bestFor}`)
    .join("\n");

  return `Recommended provider shortlist: ${names}.\n\nCommercial rationale:\n${strengths}\n\nMarket coverage: ${coverage || "to be validated"}.\n\nSuggested sales angle: position this as a curated provider mix based on operator fit, launch readiness, promotional capability and portfolio differentiation.`;
}
