export interface Testimonial {
  name: string;
  location: string;
  service: string;
  quote: string;
  rating: number;
  /** Optional headshot at /public/team or /public/reviews — renders initials when absent. */
  photoUrl?: string;
  /** e.g. "Jan 2026" — shown under the name when set. */
  date?: string;
  /** Curated fallback vs live Google pull (set automatically by /api/reviews). */
  source?: "curated" | "google";
}

// No curated/fabricated testimonials. Real reviews render only when
// GOOGLE_MAPS_API_KEY + GOOGLE_PLACE_ID are set and /api/reviews returns
// source: "google". Until then the UI shows an honest "reviews pending" state.
export const testimonials: Testimonial[] = [];

export interface BusinessStat {
  value: string;
  label: string;
}

export const businessStats: BusinessStat[] = [
  { value: "2 hrs", label: "Typical response, Mon–Fri 8am–6pm" },
  { value: "$75", label: "Starting rate for remote fixes" },
  { value: "No fix, no fee", label: "On remote work we can't resolve" },
];
