import type { LatLng } from "@/types/food";

/**
 * A hand-drawn map of Jaipur. Coordinates are approximate and only place a
 * neighbourhood, never a restaurant's front door. The projection magnifies the
 * centre, because that is where most of the food is.
 */

export interface Point {
  x: number;
  y: number;
}

export const MAP = { width: 520, height: 684 };

const CENTRE: LatLng = [26.913, 75.812];
/** Degrees from the centre at which the magnification has halved. Smaller means a stronger lens. */
const LENS = 0.04;
const LNG_SCALE = Math.cos((CENTRE[0] * Math.PI) / 180);

export function project([lat, lng]: LatLng): Point {
  const dx = (lng - CENTRE[1]) * LNG_SCALE;
  const dy = CENTRE[0] - lat;
  const scale = 480 / (Math.hypot(dx, dy) + LENS);
  const round = (n: number) => Math.round(n * 10) / 10;
  return { x: round(270 + dx * scale), y: round(322 + dy * scale) };
}

/** Adds points along each leg, so straight roads bend with the lens instead of cutting across it. */
function densify(points: LatLng[]): LatLng[] {
  return points.flatMap((to, i) => {
    if (i === 0) return [to];
    const from = points[i - 1];
    return Array.from({ length: 6 }, (_, step): LatLng => {
      const t = (step + 1) / 6;
      return [from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t];
    });
  });
}

const line = (points: LatLng[]) =>
  densify(points)
    .map(project)
    .map(({ x, y }, i) => `${i === 0 ? "M" : "L"}${x} ${y}`)
    .join("");
const shape = (points: LatLng[]) => `${line([...points, points[0]])}Z`;

export const WALLED_CITY = shape([
  [26.9262, 75.808], [26.9168, 75.8105], [26.9166, 75.8165], [26.9147, 75.8262], [26.9118, 75.8345],
  [26.918, 75.8424], [26.928, 75.84], [26.9345, 75.8305], [26.933, 75.818], [26.9295, 75.81],
]);

export const BAZAARS = [
  line([[26.9262, 75.808], [26.9248, 75.8185], [26.923, 75.8268], [26.9213, 75.8345], [26.918, 75.8424]]),
  line([[26.9248, 75.8185], [26.9166, 75.8165]]),
  line([[26.924, 75.8222], [26.9157, 75.8212]]),
  line([[26.923, 75.8268], [26.9147, 75.8262]]),
  line([[26.923, 75.8268], [26.9345, 75.8305]]),
  line([[26.9213, 75.8345], [26.9118, 75.8345]]),
];

export const ROADS = [
  // MI Road, on to Ajmer Road
  line([[26.9147, 75.8262], [26.9155, 75.8165], [26.9163, 75.8115], [26.919, 75.8015], [26.909, 75.782], [26.9, 75.755], [26.89, 75.72]]),
  // Station Road
  line([[26.9262, 75.808], [26.9196, 75.788]]),
  // Tonk Road
  line([[26.9155, 75.8165], [26.8985, 75.8105], [26.88, 75.8], [26.855, 75.795], [26.8, 75.79]]),
  // JLN Marg
  line([[26.9147, 75.82], [26.897, 75.8175], [26.88, 75.8125], [26.855, 75.807], [26.815, 75.806]]),
  // Amer Road
  line([[26.9345, 75.8305], [26.951, 75.84], [26.985, 75.85], [27.02, 75.86]]),
  // Sikar Road
  line([[26.9262, 75.808], [26.94, 75.793], [26.965, 75.775], [27.01, 75.76]]),
  // Agra Road
  line([[26.918, 75.8424], [26.905, 75.855], [26.9, 75.9]]),
];

export const PARKS = [
  shape([[26.9142, 75.8172], [26.9142, 75.8225], [26.9098, 75.822], [26.9098, 75.8172]]),
  shape([[26.9072, 75.8055], [26.9072, 75.8095], [26.9015, 75.809], [26.9015, 75.8045]]),
  shape([[26.932, 75.808], [26.95, 75.8], [26.968, 75.815], [26.962, 75.83], [26.942, 75.823]]),
  shape([[26.875, 75.814], [26.875, 75.824], [26.857, 75.822], [26.859, 75.812]]),
];

export const LAKE = shape([[26.949, 75.843], [26.952, 75.852], [26.96, 75.853], [26.962, 75.846], [26.957, 75.84]]);

/**
 * Neighbourhoods on the map. Vaishali Nagar and Vidyadhar Bagh sit closer in than they really are, to fit. `areas` match the start of
 * `area` in the mentions. `wideOnly` labels are hidden on phones, where they would overlap.
 */
export const NEIGHBOURHOODS = [
  { id: "johari-bazaar", name: "Johari Bazaar", at: [26.9185, 75.828], areas: ["Johari Bazaar", "Gopalji Ka Rasta", "Sanganeri Gate"] },
  { id: "chaura-rasta", name: "Chaura Rasta", wideOnly: true, labelAbove: true, at: [26.918, 75.8205], areas: ["Chaura Rasta", "Bapu Bazaar", "Nehru Bazaar"] },
  { id: "chandpole", name: "Chandpole", wideOnly: true, labelAbove: true, at: [26.9235, 75.8135], areas: ["Chandpole", "Kishanpol"] },
  { id: "city-palace", name: "City Palace", labelAbove: true, at: [26.9275, 75.8245], areas: ["City Palace", "Near Hawa Mahal", "Opposite Hawa Mahal", "Near Govind Dev Ji", "Badi Chopad"] },
  { id: "mi-road", name: "MI Road", at: [26.9165, 75.8095], areas: ["MI Road"] },
  { id: "c-scheme", name: "C-Scheme", at: [26.908, 75.803], areas: ["C-Scheme", "Azad Marg", "Ashok Nagar", "Sardar Patel Marg", "Dhuleshwar", "Behind the High Court"] },
  { id: "station-road", name: "Station Road", at: [26.922, 75.7945], areas: ["Station Road", "Bani Park", "Gopalbari", "Hathroi", "Hotel Pearl Palace"] },
  { id: "civil-lines", name: "Civil Lines", at: [26.9035, 75.7845], areas: ["Civil Lines", "Ajmer Road", "Bais Godam", "22 Godam"] },
  { id: "ram-niwas", name: "Ram Niwas Garden", wideOnly: true, at: [26.9105, 75.8215], areas: ["Ram Niwas"] },
  { id: "narain-niwas", name: "Narain Niwas", wideOnly: true, labelAbove: true, at: [26.8965, 75.8125], areas: ["Narain Niwas", "Next to Bar Palladio", "Rambagh", "Bhawani Singh", "Near Trimurti"] },
  { id: "raja-park", name: "Raja Park", at: [26.8975, 75.8295], areas: ["Raja Park"] },
  { id: "jkk", name: "Jawahar Kala Kendra", labelAbove: true, at: [26.8805, 75.8055], areas: ["Jawahar Kala Kendra", "Lal Kothi"] },
  { id: "malviya-nagar", name: "Malviya Nagar", at: [26.855, 75.8155], areas: ["Malviya Nagar", "Smriti Van", "JLN Marg"] },
  { id: "tonk-road", name: "Tonk Road", at: [26.843, 75.7955], areas: ["Tonk Road", "Hotel Clarks Amer", "Near Patrika Gate"] },
  { id: "mansarovar", name: "Mansarovar", at: [26.858, 75.764], areas: ["Mansarovar"] },
  { id: "vaishali", name: "Vaishali Nagar", wideOnly: true, labelAbove: true, at: [26.911, 75.773], areas: ["Vaishali", "Chitrakoot"] },
  { id: "vidyadhar-bagh", name: "Vidyadhar Bagh", wideOnly: true, at: [26.9075, 75.8445], areas: ["Vidyadhar"] },
  { id: "nahargarh", name: "Nahargarh", at: [26.943, 75.8145], areas: ["Nahargarh"] },
  { id: "amer", name: "Amer", at: [26.984, 75.85], areas: ["Amer"] },
  { id: "sikar-road", name: "Sikar Road", at: [26.962, 75.777], areas: ["Sikar"] },
] as const satisfies readonly { id: string; name: string; labelAbove?: boolean; wideOnly?: boolean; at: LatLng; areas: readonly string[] }[];

export type NeighbourhoodId = (typeof NEIGHBOURHOODS)[number]["id"];

export const neighbourhoodOf = (area: string): NeighbourhoodId | null =>
  NEIGHBOURHOODS.find(({ areas }) => areas.some((start) => area.startsWith(start)))?.id ?? null;

/** The part of the map that shows the old walled city, for the walking guide. */
export const OLD_CITY_VIEW = { x: 225, y: 150, width: 250, height: 190 };
