export type Listing = {
  id: string;
  address: string;
  area: string;
  price: number;
  beds: number;
  baths: number;
  tag: string;
  color: string;
  description: string;
};

const LISTINGS: Listing[] = [
  { id: "1", address: "14 Ashgrove Road", area: "Clapham, London", price: 725000, beds: 3, baths: 2, tag: "New instruction", color: "#2563eb", description: "A bright three-bedroom terrace two minutes from Clapham Common, recently rewired and replastered throughout." },
  { id: "2", address: "Flat 6, Marlowe Court", area: "Islington, London", price: 495000, beds: 2, baths: 1, tag: "Chain-free", color: "#16a34a", description: "A well-proportioned second-floor conversion flat with a private balcony overlooking a quiet garden square." },
  { id: "3", address: "22 Birchwood Lane", area: "Chiswick, London", price: 1150000, beds: 4, baths: 3, tag: "Reduced", color: "#dc2626", description: "A substantial Victorian semi with a rear extension, underfloor heating, and a south-facing garden." },
  { id: "4", address: "Flat 3, The Sailmakers", area: "Bristol Harbourside", price: 340000, beds: 1, baths: 1, tag: "New instruction", color: "#7c3aed", description: "A modern one-bedroom apartment with floor-to-ceiling glazing looking straight onto the harbour." },
  { id: "5", address: "9 Hollyfield Avenue", area: "Didsbury, Manchester", price: 560000, beds: 3, baths: 2, tag: "Just listed", color: "#b45309", description: "A stylish semi-detached family home close to Didsbury village, with a newly fitted kitchen-diner." },
  { id: "6", address: "Flat 12, Cedar House", area: "Jesmond, Newcastle", price: 285000, beds: 2, baths: 1, tag: "Chain-free", color: "#0891b2", description: "A characterful two-bedroom flat in a converted townhouse, five minutes' walk from Jesmond Metro." },
];

function delay<T>(value: T, ms: number): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

// Identical for every visitor, so it's safe to cache and prerender into the
// static shell — this is the part "use cache" is allowed to keep.
export async function fetchListingsCore(): Promise<Listing[]> {
  return delay(LISTINGS, 2000);
}

export async function fetchListingCore(id: string): Promise<Listing | undefined> {
  return delay(LISTINGS.find((l) => l.id === id), 2000);
}

// The same 3 listings on every listing's detail page, completely unrelated
// to which one you're viewing — exactly like a "Similar products" rail.
// Safe to cache because it never depends on the URL.
export async function fetchSimilarListings(): Promise<Listing[]> {
  return delay(LISTINGS.slice(0, 3), 1500);
}
