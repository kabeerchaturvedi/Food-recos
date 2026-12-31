/** How each guide is named on the page. The best-known come first, and so do their picks. */
const GUIDE_NAMES: Record<string, string> = {
  "timeout.com": "Time Out",
  "cntraveller.in": "Condé Nast Traveller",
  "baristamagazine.com": "Barista Magazine",
  "outlooktraveller.com": "Outlook Traveller",
  "oteats.outlooktraveller.com": "Outlook Traveller Eats",
  "ellegourmet.in": "Elle Gourmet",
  "thenodmag.com": "The Nod",
  "curlytales.com": "Curly Tales",
  "homegrown.co.in": "Homegrown",
  "businesstoday.in": "Business Today",
  "eazydiner.com": "EazyDiner",
  "magicpin.in": "magicpin",
  "traveltriangle.com": "TravelTriangle",
  "inditales.com": "Inditales",
  "jaipurthrumylens.com": "Jaipur Thru My Lens",
  "thefoodiediaries.co": "The Foodie Diaries",
  "davidsbeenhere.com": "David's Been Here",
  "chompslurrpburp.com": "Chomp Slurrp Burp",
  "anoushkaprobyn.com": "Anoushka Probyn",
  "theindiaunscripted.com": "The India Unscripted",
  "travelinsighter.com": "Travel Insighter",
  "lazyatra.com": "Lazyatra",
  "myyatradiary.com": "My Yatra Diary",
  "trawell.in": "Trawell",
  "greavesindia.com": "Greaves India",
  "cabrentalhub.in": "Cab Rental Hub",
};
const ORDER = Object.values(GUIDE_NAMES);

export const REDDIT_USER = "a Reddit user";

/** Falls back to the web address for a guide that has no name here yet. */
export const guideName = (site: string) => GUIDE_NAMES[site] ?? site;

const rank = (name: string) => (ORDER.indexOf(name) + ORDER.length + 1) % (ORDER.length + 1);

/** Names who picked something instead of counting them: "Time Out, Barista Magazine and others". */
export function pickedBy(names: string[]): string {
  const sorted = [...new Set(names)].sort((a, b) => rank(a) - rank(b));
  if (sorted.length <= 2) return sorted.join(" and ");
  return `${sorted[0]}, ${sorted[1]} and others`;
}
