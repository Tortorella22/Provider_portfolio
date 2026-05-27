import { useMemo, useState } from "react";
import { ProviderCard } from "./components/ProviderCard";
import { ProviderPopup } from "./components/ProviderPopup";
import { ShortlistPanel } from "./components/ShortlistPanel";
import { providers as baseProviders, type Provider } from "./providers";
import { applyProviderExistingUpdates } from "./data/providerUpdateHelpers";
import { applySalesProviderAutoCompletions } from "./data/salesProviderAutoCompletion";
import "./index.css";

const qtechLogoSrc = "data:image/png;base64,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";

type ProviderFilters = {
  market: string;
  currency: string;
  gameType: string;
  tag: string;
};

type SortMode = "recommended" | "readiness" | "name";

const shortlistStorageKey = "qtech-provider-portfolio-shortlist-v7";
const defaultFilters: ProviderFilters = {
  market: "All",
  currency: "All",
  gameType: "All",
  tag: "All",
};

const scenarioChips = [
  "CIS localized slots",
  "MGA premium live casino",
  "Sportsbook casino cross-sell",
  "LATAM mobile slots",
  "VIP high volatility",
  "Free spins tournaments",
];

const preparedDemoScenarios = [
  {
    title: "CIS localized casino",
    query: "CIS localized slots",
    brief: "CIS-focused operator looking for localized casino content, familiar currencies and strong slot coverage",
    talkTrack:
      "Show how a Sales user can start from a regional operator need, surface localized casino content, open provider storytelling and build a shortlist in under two minutes.",
  },
  {
    title: "MGA premium live",
    query: "MGA premium live casino",
    brief:
      "MGA operator looking for premium live casino and trusted regulated content",
    talkTrack:
      "Use this to show regulated-market positioning, live-casino credibility and provider-level talking points.",
  },
  {
    title: "Sportsbook cross-sell",
    query: "Sportsbook casino cross-sell",
    brief:
      "Sportsbook operator looking to add casino content for mobile-first cross-sell",
    talkTrack:
      "Use this to show how the portfolio helps Sales move from sportsbook context into casino recommendations.",
  },
];




const demoProviderNarrativeOverrides: Record<string, Partial<Provider>> = {
  betby: {
    summary:
      "Full sportsbook and esports solution built for fast market expansion and strong operator control.",
    storytelling:
      "Betby is the provider to lead with when an operator needs a serious sportsbook layer rather than only casino content. The commercial story is speed, flexibility and coverage: give the operator a modern sportsbook product that can support expansion, retention and cross-sell into casino.",
    commercialNotes:
      "Use Betby when the operator needs sportsbook depth, trading flexibility and a strong cross-sell story between sports and casino.",
    bestFor:
      "Sportsbook-first operators, emerging markets, esports-led brands and casino operators adding sports betting.",
    risk: "Commercial scope, trading responsibilities and regulated-market requirements should be confirmed before presenting final timelines.",
    priority: "Tier 1",
    launchReadiness: 92,
    promoStrength: "High",
    commercialFit: "Premium",
    integrationStatus: "Ready",
    pushPriority: "Push",
  },
  evolution: {
    summary:
      "Premium live casino benchmark for regulated operators and high-value audiences.",
    storytelling:
      "Evolution is the credibility play. It gives Sales a premium live-casino story that operators instantly understand: trusted studios, premium tables, strong game-show formats and proven appeal for VIP and regulated markets.",
    commercialNotes:
      "Lead with Evolution when the operator wants premium live casino, brand credibility and high-value player engagement.",
    bestFor:
      "MGA operators, regulated brands, premium live casino launches, VIP retention and table-game led strategies.",
    risk: "Premium commercial terms and market availability should be checked before positioning it as a default option.",
    priority: "Tier 1",
    launchReadiness: 96,
    promoStrength: "High",
    commercialFit: "Premium",
    integrationStatus: "Live",
    pushPriority: "Push",
  },
  pragmaticplay: {
    summary:
      "Mass-market casino powerhouse across slots, live casino and promotional mechanics.",
    storytelling:
      "Pragmatic Play is the volume and campaign engine. It works when operators want recognizable content, strong release cadence and promotional tools that CRM teams can activate quickly.",
    commercialNotes:
      "Use Pragmatic Play when the operator needs high recognition, broad portfolio coverage and strong campaign support.",
    bestFor:
      "Mass-market casino brands, LATAM campaigns, multi-product operators and promotional calendars.",
    risk: "Very broad distribution means differentiation should come from campaign packaging and operator-specific positioning.",
    priority: "Tier 1",
    launchReadiness: 95,
    promoStrength: "Very High",
    commercialFit: "Mass Market",
    integrationStatus: "Live",
    pushPriority: "Push",
  },
  spribe: {
    summary:
      "Instant-game specialist strongly associated with crash-style engagement and social casino behaviour.",
    storytelling:
      "Spribe is the instant-games story. It is strongest when the operator wants a simple, recognizable engagement mechanic that works well on mobile, social traffic and younger player segments.",
    commercialNotes:
      "Lead with Spribe for crash demand, mobile-first acquisition and fast session engagement.",
    bestFor:
      "Brazil, LATAM, crypto casinos, mobile-first brands and operators looking for crash/instant games.",
    risk: "The crash category can be highly competitive, so it should be positioned with audience fit and responsible-product checks.",
    priority: "Tier 1",
    launchReadiness: 94,
    promoStrength: "High",
    commercialFit: "Strong",
    integrationStatus: "Ready",
    pushPriority: "Push",
  },
  aviatrix: {
    summary:
      "Crash-style aviation game with strong brand identity and promotional flexibility.",
    storytelling:
      "Aviatrix is easy for Sales to explain: a distinctive crash product with a clear visual identity, strong mobile appeal and a direct fit for operators asking for instant games without needing a huge content rollout.",
    commercialNotes:
      "Use Aviatrix when the operator specifically asks for crash, instant games or a recognizable mobile-first hero product.",
    bestFor:
      "Crypto casinos, LATAM, Africa, mobile-first sportsbooks and operators looking for a fast cross-sell product.",
    risk: "Confirm market restrictions and category appetite before using it as the lead recommendation.",
    priority: "Tier 1",
    launchReadiness: 91,
    promoStrength: "High",
    commercialFit: "Strong",
    integrationStatus: "Ready",
    pushPriority: "Push",
  },
  bgaming: {
    summary:
      "Crypto-friendly slot and casual casino studio with strong localization potential.",
    storytelling:
      "BGaming is a strong fit when Sales needs a flexible, crypto-aware studio with content that can be localized and positioned for fast-growing markets. It is useful for operators that want modern content without only relying on the biggest premium suppliers.",
    commercialNotes:
      "Use BGaming for crypto-friendly operators, localized campaigns and modern slot portfolios.",
    bestFor:
      "Crypto casinos, LATAM, emerging markets, mobile casino brands and operators wanting fresh slot content.",
    risk: "Check exact regulated-market scope and operator-specific game availability.",
    priority: "Tier 1",
    launchReadiness: 90,
    promoStrength: "High",
    commercialFit: "Strong",
    integrationStatus: "Ready",
    pushPriority: "Push",
  },
  hacksawgaming: {
    summary:
      "High-volatility studio built for modern slot audiences, streamer culture and bold game identity.",
    storytelling:
      "Hacksaw is the sharp, high-volatility recommendation. It gives operators a modern content story: distinctive mechanics, strong streamer appeal and a player base that responds to volatility, bonus features and memorable game design.",
    commercialNotes:
      "Lead with Hacksaw when the operator wants younger audiences, streamer-friendly content and high-volatility engagement.",
    bestFor:
      "Crypto casinos, VIP/high-volatility segments, streamer traffic and modern slot lobbies.",
    risk: "High volatility is not ideal for every casual audience; position it carefully by segment.",
    priority: "Tier 1",
    launchReadiness: 91,
    promoStrength: "High",
    commercialFit: "Premium",
    integrationStatus: "Ready",
    pushPriority: "Push",
  },
  relaxgaming: {
    summary:
      "Premium aggregation and slot studio with strong regulated-market credibility.",
    storytelling:
      "Relax Gaming is the mature premium choice. It can be positioned as a trusted content partner with a strong studio network, recognizable slot brands and a regulated-market mindset.",
    commercialNotes:
      "Use Relax when the operator wants premium content depth, trusted aggregation and strong regulated-market positioning.",
    bestFor:
      "European operators, premium casino brands, regulated markets and operators wanting a balanced slot portfolio.",
    risk: "Commercial terms and specific market certification should be validated before final proposal.",
    priority: "Tier 1",
    launchReadiness: 92,
    promoStrength: "High",
    commercialFit: "Premium",
    integrationStatus: "Ready",
    pushPriority: "Push",
  },
  playngo: {
    summary:
      "Recognized premium slot studio with long-standing brand trust and regulated-market appeal.",
    storytelling:
      "Play'n GO is a safe premium recommendation when Sales needs quality, recognition and regulated-market credibility. It is not just a content add-on; it is a trust signal in the operator's casino lobby.",
    commercialNotes:
      "Use Play'n GO when the operator values premium slots, compliance credibility and recognizable content.",
    bestFor:
      "Regulated markets, European operators, premium slot lobbies and brands that need trusted content.",
    risk: "Availability, fees and market restrictions should be checked before client-facing commitment.",
    priority: "Tier 1",
    launchReadiness: 90,
    promoStrength: "Medium",
    commercialFit: "Premium",
    integrationStatus: "Ready",
    pushPriority: "Selective",
  },
  ezugi: {
    summary:
      "Live casino provider useful for broader live dealer coverage and regional live-casino strategies.",
    storytelling:
      "Ezugi gives Sales a practical live-casino angle: broaden the operator's live dealer offer, support regional preferences and provide an alternative or complement to premium live suppliers.",
    commercialNotes:
      "Use Ezugi when the operator wants additional live casino depth, regional live content or a complementary live dealer option.",
    bestFor:
      "Live casino expansion, regional live dealer coverage, emerging markets and operators needing live content diversity.",
    risk: "Positioning should be calibrated against premium live casino suppliers and market availability.",
    priority: "Tier 1",
    launchReadiness: 89,
    promoStrength: "Medium",
    commercialFit: "Strong",
    integrationStatus: "Ready",
    pushPriority: "Selective",
  },
};

function enrichDemoProvider(provider: Provider): Provider {
  const override =
    demoProviderNarrativeOverrides[providerIdentityKey(provider)];
  if (!override) return provider;

  const mergedTags = Array.from(
    new Set(
      [
        ...provider.tags,
        provider.commercialFit,
        provider.promoStrength,
        provider.priority,
      ].filter(Boolean) as string[],
    ),
  );

  return {
    ...provider,
    ...override,
    tags: Array.from(new Set([...(override.tags || []), ...mergedTags])),
    dataStatus:
      provider.dataStatus === "Draft" ? "Needs Review" : provider.dataStatus,
    missingData:
      provider.missingData?.filter(
        (item) =>
          ![
            "summary",
            "storytelling",
            "commercialNotes",
            "bestFor",
            "risk",
          ].includes(item),
      ) || provider.missingData,
  };
}

const keywordAliases: Record<string, string[]> = {
  brazil: ["brasil", "latam", "portuguese", "brl", "pix"],
  latam: ["brazil", "mexico", "peru", "colombia", "spanish", "portuguese"],
  africa: ["kenya", "nigeria", "ghana", "south africa", "mobile"],
  crypto: ["bitcoin", "usdt", "crypto friendly", "digital currency", "web3"],
  crash: ["aviator", "instant", "spribe", "aviatrix"],
  live: ["live casino", "dealer", "roulette", "blackjack", "baccarat"],
  sportsbook: ["sports", "betting", "odds", "betby"],
  vip: ["premium", "high volatility", "retention", "high value"],
  tournament: ["tournaments", "leaderboard", "free spins", "promo"],
  mobile: ["mobile first", "instant", "casual"],
};

function getStoredShortlist() {
  try {
    const value = localStorage.getItem(shortlistStorageKey);
    if (!value) return [] as string[];
    const parsed = JSON.parse(value);
    return Array.isArray(parsed)
      ? parsed.filter((item) => typeof item === "string")
      : [];
  } catch {
    return [] as string[];
  }
}

function uniqueValues(groups: string[][]) {
  return Array.from(new Set(groups.flat().filter(Boolean))).sort((a, b) =>
    a.localeCompare(b),
  );
}

function normalize(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function getQueryTermGroups(query: string) {
  return normalize(query)
    .split(" ")
    .filter(Boolean)
    .map((term) => {
      const aliases = keywordAliases[term] || [];
      return Array.from(
        new Set([
          term,
          ...aliases.flatMap((alias) =>
            normalize(alias).split(" ").filter(Boolean),
          ),
        ]),
      );
    });
}

function expandQueryTerms(query: string) {
  return Array.from(new Set(getQueryTermGroups(query).flat()));
}

function providerHaystack(provider: Provider) {
  return normalize(
    [
      provider.name,
      provider.summary,
      provider.storytelling,
      provider.category,
      provider.bestFor,
      provider.commercialNotes,
      provider.risk,
      provider.markets.join(" "),
      provider.restrictedMarkets?.join(" ") ?? "",
      provider.currencies.join(" "),
      provider.languages.join(" "),
      provider.gameTypes.join(" "),
      provider.tags.join(" "),
      provider.integrationStatus,
      provider.priority,
      provider.commercialFit,
      provider.promoStrength,
      provider.volatility,
      provider.commercialModel,
      provider.promoCapabilities?.promoNotes ?? "",
    ].join(" "),
  );
}

function queryMatches(provider: Provider, query: string) {
  const termGroups = getQueryTermGroups(query);
  if (!termGroups.length) return true;
  const haystack = providerHaystack(provider);

  return termGroups.every((group) =>
    group.some((term) => haystack.includes(term)),
  );
}

function providerScore(provider: Provider, query: string) {
  const haystack = providerHaystack(provider);
  const terms = expandQueryTerms(query);
  let score = provider.launchReadiness || 60;

  if (provider.priority === "Tier 1") score += 10;
  if (provider.commercialFit === "Premium") score += 8;
  if (provider.commercialFit === "Mass Market") score += 4;
  if (provider.integrationStatus === "Live") score += 8;
  if (provider.integrationStatus === "Ready") score += 5;
  if (provider.pushPriority === "Push") score += 6;
  if (provider.promoStrength === "Very High") score += 5;
  if (provider.dataStatus === "Complete") score += 3;
  if (query.trim())
    score += Math.min(
      16,
      terms.filter((term) => haystack.includes(term)).length * 4,
    );

  return Math.max(35, Math.min(99, Math.round(score)));
}

function getMatchReasons(provider: Provider, query: string) {
  const queryTerms = expandQueryTerms(query);
  const directReasons = [
    provider.markets.find((market) =>
      queryTerms.some((term) => normalize(market).includes(term)),
    ),
    provider.gameTypes.find((gameType) =>
      queryTerms.some((term) => normalize(gameType).includes(term)),
    ),
    provider.tags.find((tag) =>
      queryTerms.some((term) => normalize(tag).includes(term)),
    ),
  ].filter(Boolean) as string[];

  const commercialReasons = [
    provider.integrationStatus,
    provider.priority,
    provider.commercialFit,
  ].filter(Boolean) as string[];
  return Array.from(new Set([...directReasons, ...commercialReasons])).slice(
    0,
    3,
  );
}

function filterProviders(
  providerList: Provider[],
  filters: ProviderFilters,
  query: string,
  sortMode: SortMode,
) {
  return providerList
    .filter((provider) => queryMatches(provider, query))
    .filter(
      (provider) =>
        filters.market === "All" || provider.markets.includes(filters.market),
    )
    .filter(
      (provider) =>
        filters.currency === "All" ||
        provider.currencies.includes(filters.currency),
    )
    .filter(
      (provider) =>
        filters.gameType === "All" ||
        provider.gameTypes.includes(filters.gameType),
    )
    .filter(
      (provider) =>
        filters.tag === "All" || provider.tags.includes(filters.tag),
    )
    .sort((a, b) => {
      if (sortMode === "name") return a.name.localeCompare(b.name);
      if (sortMode === "readiness")
        return b.launchReadiness - a.launchReadiness;
      return providerScore(b, query) - providerScore(a, query);
    });
}

function exportShortlistCsv(selectedProviders: Provider[]) {
  const headers = [
    "Provider",
    "Category",
    "Markets",
    "Currencies",
    "Game types",
    "Sales angle",
    "Best fit",
    "Watchout",
  ];
  const rows = selectedProviders.map((provider) => [
    provider.name,
    provider.category,
    provider.markets.join(" | "),
    provider.currencies.join(" | "),
    provider.gameTypes.join(" | "),
    provider.commercialNotes || provider.summary,
    provider.bestFor,
    provider.risk,
  ]);
  const csv = [headers, ...rows]
    .map((row) =>
      row
        .map((cell) => `"${String(cell ?? "").replace(/"/g, '""')}"`)
        .join(","),
    )
    .join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "provider-shortlist.csv";
  link.click();
  URL.revokeObjectURL(url);
}

function providerIdentityKey(provider: Provider) {
  return provider.name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "");
}

function getPortfolioProviders() {
  const officialProviders = applySalesProviderAutoCompletions(
    applyProviderExistingUpdates(baseProviders),
  );

  const byProviderName = new Map<string, Provider>();
  officialProviders.forEach((provider) => {
    byProviderName.set(providerIdentityKey(provider), provider);
  });

  return Array.from(byProviderName.values()).map(enrichDemoProvider);
}


export default function App() {
  const providers = useMemo(() => getPortfolioProviders(), []);
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState<ProviderFilters>(defaultFilters);
  const [sortMode, setSortMode] = useState<SortMode>("recommended");
  const [activeProvider, setActiveProvider] = useState<Provider | null>(null);
  const [shortlist, setShortlist] = useState<string[]>(getStoredShortlist);
  const [visibleCount, setVisibleCount] = useState(72);
  const [demoBrief, setDemoBrief] = useState(preparedDemoScenarios[0].brief);

  const options = useMemo(
    () => ({
      markets: uniqueValues(providers.map((provider) => provider.markets)),
      currencies: uniqueValues(
        providers.map((provider) => provider.currencies),
      ),
      gameTypes: uniqueValues(providers.map((provider) => provider.gameTypes)),
      tags: uniqueValues(providers.map((provider) => provider.tags)),
    }),
    [providers],
  );

  const results = useMemo(
    () => filterProviders(providers, filters, query, sortMode),
    [providers, filters, query, sortMode],
  );
  const visibleResults = results.slice(0, visibleCount);
  const shortlistedProviders = useMemo(
    () => providers.filter((provider) => shortlist.includes(provider.id)),
    [providers, shortlist],
  );
  const activeFilters = Object.entries(filters).filter(
    ([, value]) => value !== "All",
  );
  const topFiveResults = results.slice(0, 5);

  function updateShortlist(nextShortlist: string[]) {
    const cleanShortlist = Array.from(new Set(nextShortlist));
    setShortlist(cleanShortlist);
    localStorage.setItem(shortlistStorageKey, JSON.stringify(cleanShortlist));
  }

  function toggleShortlist(provider: Provider) {
    updateShortlist(
      shortlist.includes(provider.id)
        ? shortlist.filter((id) => id !== provider.id)
        : [...shortlist, provider.id],
    );
  }

  function removeFromShortlist(providerId: string) {
    updateShortlist(shortlist.filter((id) => id !== providerId));
  }

  function resetWorkspace() {
    setQuery("");
    setFilters(defaultFilters);
    setSortMode("recommended");
    setVisibleCount(72);
  }

  function addTopResultsToShortlist() {
    updateShortlist([
      ...shortlist,
      ...topFiveResults.map((provider) => provider.id),
    ]);
  }




  function copyTopMatchSummary() {
    const lines = topFiveResults.slice(0, 5).map((provider, index) => {
      const reasons =
        getMatchReasons(provider, query).join(", ") ||
        provider.bestFor ||
        provider.summary;
      return `${index + 1}. ${provider.name} — ${provider.commercialNotes || provider.summary} (${reasons})`;
    });
    navigator.clipboard?.writeText(
      [
        `Scenario: ${query || demoBrief}`,
        "Recommended providers:",
        ...lines,
      ].join("\n"),
    );
  }

  return (
    <main className="app-shell app-shell--clean">
      <header className="clean-topbar">
        <div className="clean-brand">
          <img
            src={qtechLogoSrc}
            alt="QTech Games"
            style={{
              height: "74px",
              width: "auto",
              maxWidth: "340px",
              objectFit: "contain",
              display: "block",
              flexShrink: 0,
            }}
          />
          <div>
            <span className="eyebrow">QTech Sales Department</span>
            <h1>Provider Portfolio</h1>
          </div>
        </div>
        <div className="clean-stats">
          <div>
            <strong>{providers.length}</strong>
            <span>providers</span>
          </div>
          <div>
            <strong>{results.length}</strong>
            <span>matches</span>
          </div>
          <div>
            <strong>{shortlist.length}</strong>
            <span>shortlist</span>
          </div>
        </div>
      </header>

      <section className="clean-search-panel">
        <div className="clean-search-panel__header">
          <div>
            <span className="eyebrow">Sales discovery</span>
            <h2>Discover providers, validate fit, and build client-ready recommendations.</h2>
          </div>
          <div className="clean-actions">
            <button
              type="button"
              className="ghost-button"
              onClick={resetWorkspace}
            >
              Reset
            </button>
            <button
              type="button"
              className="ghost-button"
              disabled={!topFiveResults.length}
              onClick={addTopResultsToShortlist}
            >
              Shortlist recommended
            </button>
            <button
              type="button"
              className="primary-button"
              disabled={!shortlistedProviders.length}
              onClick={() => exportShortlistCsv(shortlistedProviders)}
            >
              Export
            </button>
          </div>
        </div>

        <label className="clean-search-box">
          <input
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setVisibleCount(72);
            }}
            placeholder="Search by market, vertical, currency or need: CIS slots, MGA live casino, sportsbook cross-sell..."
          />
        </label>

        <div
          className="scenario-row scenario-row--clean"
          aria-label="Suggested searches"
        >
          {scenarioChips.map((scenario) => (
            <button
              key={scenario}
              type="button"
              onClick={() => {
                setQuery(scenario);
                setVisibleCount(72);
              }}
            >
              {scenario}
            </button>
          ))}
        </div>

        <div className="filter-grid filter-grid--clean">
          {(
            [
              ["market", "Market", options.markets],
              ["currency", "Currency", options.currencies],
              ["gameType", "Game type", options.gameTypes],
              ["tag", "Tag", options.tags],
            ] as const
          ).map(([key, label, values]) => (
            <label key={key}>
              <span>{label}</span>
              <select
                value={filters[key]}
                onChange={(event) => {
                  setFilters({ ...filters, [key]: event.target.value });
                  setVisibleCount(72);
                }}
              >
                <option>All</option>
                {values.map((value) => (
                  <option key={value}>{value}</option>
                ))}
              </select>
            </label>
          ))}
          <label>
            <span>Sort</span>
            <select
              value={sortMode}
              onChange={(event) => setSortMode(event.target.value as SortMode)}
            >
              <option value="recommended">Recommended</option>
              <option value="readiness">Launch readiness</option>
              <option value="name">Name</option>
            </select>
          </label>
        </div>


        {(query || activeFilters.length > 0) && (
          <div className="active-filter-row active-filter-row--clean">
            {query && (
              <button type="button" onClick={() => setQuery("")}>
                Search: {query} ×
              </button>
            )}
            {activeFilters.map(([key, value]) => (
              <button
                key={key}
                type="button"
                onClick={() => setFilters({ ...filters, [key]: "All" })}
              >
                {key}: {value} ×
              </button>
            ))}
          </div>
        )}
      </section>

      <section className="clean-workspace-grid">
        <div className="results-column">
          <div className="section-heading section-heading--clean">
            <div>
              <span className="eyebrow">Results</span>
              <h2>{query || activeFilters.length ? `${results.length} matches` : `${results.length} providers`}</h2>
            </div>
            <span className="result-note">
              {results.length ? `Showing ${visibleResults.length} of ${results.length}` : "No matches"}
            </span>
          </div>

          {(query || activeFilters.length > 0) && topFiveResults.length > 0 && (
            <div className="clean-topmatches">
              <span>Recommended start</span>
              <strong>
                {topFiveResults
                  .slice(0, 4)
                  .map((provider) => provider.name)
                  .join(" · ")}
              </strong>
              <button
                type="button"
                className="ghost-button"
                onClick={copyTopMatchSummary}
              >
                Copy recommendation
              </button>
            </div>
          )}

          {results.length ? (
            <>
              <div className="provider-grid provider-grid--clean">
                {visibleResults.map((provider) => (
                  <ProviderCard
                    key={provider.id}
                    provider={provider}
                    score={providerScore(provider, query)}
                    matchReasons={getMatchReasons(provider, query)}
                    selectedMarket={filters.market}
                    selected={shortlist.includes(provider.id)}
                    onOpen={() => setActiveProvider(provider)}
                    onToggleShortlist={() => toggleShortlist(provider)}
                  />
                ))}
              </div>
              {visibleResults.length < results.length && (
                <button
                  type="button"
                  className="load-more-button"
                  onClick={() => setVisibleCount((count) => count + 48)}
                >
                  Load more providers
                </button>
              )}
            </>
          ) : (
            <div className="empty-state">
              <h3>No providers found</h3>
              <p>Remove a filter or search for a broader commercial need.</p>
            </div>
          )}
        </div>

        <ShortlistPanel
          providers={shortlistedProviders}
          operatorBrief={demoBrief}
          onOperatorBriefChange={setDemoBrief}
          onOpenProvider={setActiveProvider}
          onRemoveProvider={removeFromShortlist}
          onClear={() => updateShortlist([])}
          onExport={() => exportShortlistCsv(shortlistedProviders)}
        />
      </section>

      {activeProvider && (
        <ProviderPopup
          provider={activeProvider}
          selected={shortlist.includes(activeProvider.id)}
          onClose={() => setActiveProvider(null)}
          onToggleShortlist={() => toggleShortlist(activeProvider)}
        />
      )}
    </main>
  );
}
