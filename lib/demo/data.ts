// Mock data + simulated latencies for the classic/instant nav demo.
// Delays are throttled well above real network time so the before/after
// difference is unmistakable live, on a fast local dev server.
export const CORE_FETCH_DELAY_MS = 1400; // stands in for the GraphQL listing/search round trip
export const VIEWER_CONTEXT_DELAY_MS = 600; // stands in for cookies/headers/Optimizely resolution
export const LIVE_ACTIVITY_DELAY_MS = 600; // stands in for a live "N viewing now" read

export type Listing = {
  id: string;
  price: string;
  address: string;
  beds: number;
  baths: number;
  sqft: number;
  agent: string;
  tag?: "New" | "Reduced" | "Under Offer";
  gradient: string;
  description: string;
};

export const LISTINGS: Listing[] = [
  { id: "10234871", price: "£625,000", address: "14 Cedarwood Close, Bristol BS6", beds: 3, baths: 2, sqft: 1180, agent: "Hartley & Co", tag: "New", gradient: "from-orange-200 via-amber-100 to-rose-100", description: "A beautifully presented three-bedroom Victorian terrace with a landscaped south-facing garden and original period features throughout." },
  { id: "10234872", price: "£389,950", address: "27 Wren Gardens, Leeds LS8", beds: 2, baths: 1, sqft: 760, agent: "Northgate Property", gradient: "from-sky-200 via-blue-100 to-indigo-100", description: "A well-proportioned two-bedroom apartment on the top floor of a converted mill, with exposed brick and a private balcony." },
  { id: "10234873", price: "£1,150,000", address: "3 Alderman Row, London N6", beds: 4, baths: 3, sqft: 2100, agent: "Frost & Kelling", tag: "Reduced", gradient: "from-violet-200 via-purple-100 to-fuchsia-100", description: "An architect-designed four-bedroom family home close to Highgate Village, with a vaulted kitchen extension and home office." },
  { id: "10234874", price: "£274,500", address: "9 Thistle Court, Glasgow G12", beds: 2, baths: 1, sqft: 690, agent: "Clyde Residential", gradient: "from-emerald-200 via-teal-100 to-cyan-100", description: "A bright two-bedroom sandstone conversion moments from the West End, with high ceilings and a shared residents' garden." },
  { id: "10234875", price: "£849,000", address: "41 Millrace Lane, Oxford OX2", beds: 3, baths: 2, sqft: 1340, agent: "Summertown Homes", tag: "Under Offer", gradient: "from-amber-200 via-orange-100 to-red-100", description: "A characterful three-bedroom cottage backing onto the river, recently renovated with a bespoke kitchen and log burner." },
  { id: "10234876", price: "£512,000", address: "6 Farrier Mews, Manchester M20", beds: 3, baths: 2, sqft: 1050, agent: "Didsbury Estates", gradient: "from-lime-200 via-green-100 to-emerald-100", description: "A modern mews house on a quiet development, with an integrated garage and a low-maintenance courtyard garden." },
  { id: "10234877", price: "£465,000", address: "18 Pinfold Street, Birmingham B15", beds: 2, baths: 2, sqft: 840, agent: "Edgbaston & Partners", tag: "New", gradient: "from-rose-200 via-pink-100 to-orange-100", description: "A stylish two-bedroom penthouse with a wraparound terrace and skyline views over the city centre." },
  { id: "10234878", price: "£705,000", address: "2 Saltmarsh Row, Brighton BN1", beds: 3, baths: 1, sqft: 990, agent: "Coastline Property", gradient: "from-cyan-200 via-sky-100 to-blue-100", description: "A five-minute walk from the seafront, this three-bedroom townhouse has a roof terrace and a converted studio outbuilding." },
  { id: "10234879", price: "£339,000", address: "55 Orchard Rise, Sheffield S11", beds: 2, baths: 1, sqft: 720, agent: "Peak District Homes", gradient: "from-yellow-200 via-lime-100 to-green-100", description: "A well-kept semi-detached bungalow on a corner plot, with off-street parking and a mature rear garden." },
];

function delay(ms: number) {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}

/** The expensive, per-request-identical part: the "GraphQL search" call. Safe to cache. */
export async function fetchListingsCore(): Promise<Listing[]> {
  await delay(CORE_FETCH_DELAY_MS);
  return LISTINGS;
}

/** The expensive, per-request-identical part: the "GraphQL listing" call. Safe to cache. */
export async function fetchListingCore(id: string): Promise<Listing | undefined> {
  await delay(CORE_FETCH_DELAY_MS);
  return LISTINGS.find((l) => l.id === id);
}

export type ViewerContext = {
  variant: "control" | "landlord-banner";
  savedByYou: boolean;
};

/**
 * The part that must stay fresh per request: reads cookies()/headers(), mirroring
 * zoopla-web's real PersonalizationExtras (Optimizely/experiment-variant resolution).
 * Never safe to cache — a different signed-in user must see a different result.
 */
export async function fetchViewerContext(id: string): Promise<ViewerContext> {
  const { cookies, headers } = await import("next/headers");
  const cookieStore = await cookies();
  const requestHeaders = await headers();
  await delay(VIEWER_CONTEXT_DELAY_MS);
  const ua = requestHeaders.get("user-agent") ?? "";
  const seen = cookieStore.get("zt_seen")?.value;
  const variant: ViewerContext["variant"] = (ua.length + id.length) % 2 === 0 ? "control" : "landlord-banner";
  return { variant, savedByYou: seen === id };
}

export type LiveActivity = { viewingNow: number };

/**
 * A small per-request "live" read: how many people are viewing this listing right
 * now. Uses connection() to force request-time evaluation before Date.now(), per
 * the Cache Components rule for values that must be generated on every request.
 */
export async function fetchLiveActivity(id: string): Promise<LiveActivity> {
  const { connection } = await import("next/server");
  await connection();
  await delay(LIVE_ACTIVITY_DELAY_MS);
  const seed = Array.from(id).reduce((acc, c) => acc + c.charCodeAt(0), 0);
  const bucket = Math.floor(Date.now() / 60000);
  return { viewingNow: 1 + ((seed + bucket) % 6) };
}
