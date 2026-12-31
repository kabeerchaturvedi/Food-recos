import type { Debated, MustTry, Restaurant, TrailStop } from "@/types/food";

/**
 * Details for places the site says more about, written by hand. Every other place
 * comes straight from mentions.json. Hours and costs are only filled in where a published
 * page gives them (see `detailsUrl`), so leave them null rather than guess.
 */
export const restaurants: Restaurant[] = [
  {
    id: "rawat", name: "Rawat Mishthan Bhandar", area: "Station Road",
    costForTwo: 200, hours: null, pureVeg: false, googlePlaceId: null,
    detailsUrl: "https://lbb.in/delhi/jaipur-street-food",
  },
  {
    id: "lassiwala", name: "Lassiwala (Kishan Lal)", area: "MI Road",
    mentionedAs: "Lassiwala (Kishan Lal Govind Narain Agarwal)",
    costForTwo: null, hours: "7 AM – 4 PM", pureVeg: false, googlePlaceId: null,
    detailsUrl: "https://www.knocksense.com/75-years-running-jaipurs-lassiwala-is-here-to-save-you-from-the-summer-heat",
  },
  {
    id: "lmb", name: "Laxmi Mishthan Bhandar (LMB)", area: "Johari Bazaar",
    costForTwo: 1000, hours: "8 AM – 11 PM", pureVeg: false, googlePlaceId: null,
    detailsUrl: "https://www.eazydiner.com/jaipur/laxmi-mishthan-bhandar-pink-city-jaipur-645073",
  },
  {
    id: "handi", name: "Handi Restaurant", mentionedAs: "Handi", area: "MI Road",
    costForTwo: 1200, hours: "12 – 3:30 PM, 6 – 11 PM", pureVeg: false, googlePlaceId: null,
    detailsUrl: "https://www.eazydiner.com/jaipur/handi-restaurant-mi-road-jaipur-647940",
  },
  {
    id: "gulab-ji", name: "Gulab Ji Chaiwala", area: "MI Road",
    costForTwo: null, hours: "Opens around 5 AM", pureVeg: false, googlePlaceId: null,
    detailsUrl: "https://inditales.com/street-food-in-jaipur/",
  },
  {
    id: "samrat", name: "Samrat Restaurant", mentionedAs: "Samrat", area: "Chaura Rasta",
    costForTwo: null, hours: null, pureVeg: false, googlePlaceId: null, detailsUrl: null,
  },
  {
    id: "pandit-kulfi", name: "Pandit Kulfi", area: "Near Hawa Mahal",
    costForTwo: null, hours: null, pureVeg: false, googlePlaceId: null, detailsUrl: null,
  },
  {
    id: "rahul", name: "Rahul Chaat Bhandar", area: "Gopalji Ka Rasta",
    costForTwo: null, hours: null, pureVeg: false, googlePlaceId: null, detailsUrl: null,
  },
  {
    id: "johri", name: "The Johri", area: "Johari Bazaar",
    costForTwo: 2000, hours: "1 – 5 PM, 7 – 11:30 PM", pureVeg: true, googlePlaceId: null,
    detailsUrl: "https://www.timeout.com/india/restaurants/best-restaurants-jaipur",
  },
  {
    id: "baradari", name: "Baradari (City Palace)", mentionedAs: "Baradari", area: "Jaleb Chowk",
    costForTwo: 2000, hours: "11 AM – 11 PM", pureVeg: false, googlePlaceId: null,
    detailsUrl: "https://www.eazydiner.com/jaipur/the-baradari-pink-city-jaipur-646628",
  },
  {
    id: "curious-life", name: "Curious Life Coffee Roasters", area: "C-Scheme",
    costForTwo: 450, hours: null, pureVeg: false, googlePlaceId: null,
    detailsUrl: "https://traveltriangle.com/blog/cafes-in-jaipur/",
  },
  {
    id: "sawai", name: "The Sawai", area: "Malviya Nagar",
    costForTwo: 2500, hours: null, pureVeg: false, googlePlaceId: null,
    detailsUrl: "https://oteats.outlooktraveller.com/features/guides/check-out-this-list-for-jaipurs-newest-restaurant-openings",
  },
  {
    id: "nola", name: "Café Nola", area: "Malviya Nagar",
    costForTwo: 800, hours: "9 AM – 11 PM", pureVeg: false, googlePlaceId: null,
    detailsUrl: "https://curlytales.com/india/food/new-restaurants-across-india-that-have-foodies-ready-to-cancel-their-old-favourites/",
  },
  {
    id: "chor-bizarre", name: "Chor Bizarre", area: "Tonk Road",
    costForTwo: 4000, hours: null, pureVeg: false, googlePlaceId: null,
    detailsUrl: "https://oteats.outlooktraveller.com/features/guides/check-out-this-list-for-jaipurs-newest-restaurant-openings",
  },
  {
    id: "anokhi", name: "Anokhi Café", area: "C-Scheme",
    costForTwo: 750, hours: null, pureVeg: false, googlePlaceId: null,
    detailsUrl: "https://traveltriangle.com/blog/cafes-in-jaipur/",
  },
  {
    id: "tapri", name: "Tapri Central", area: "C-Scheme",
    costForTwo: 1000, hours: null, pureVeg: false, googlePlaceId: null,
    detailsUrl: "https://www.timeout.com/india/restaurants/best-restaurants-jaipur",
  },
  {
    id: "quaint", name: "Café Quaint", area: "Jawahar Kala Kendra",
    costForTwo: 600, hours: null, pureVeg: false, googlePlaceId: null,
    detailsUrl: "https://traveltriangle.com/blog/cafes-in-jaipur/",
  },
  {
    id: "bagh", name: "Once Upon a Time at The Bagh", area: "Vidyadhar Bagh",
    costForTwo: 3000, hours: null, pureVeg: false, googlePlaceId: null,
    detailsUrl: "https://www.timeout.com/india/restaurants/best-restaurants-jaipur",
  },
  {
    id: "lazy-mojo", name: "Cafe Lazy Mojo", area: "Malviya Nagar",
    costForTwo: 700, hours: null, pureVeg: false, googlePlaceId: null,
    detailsUrl: "https://traveltriangle.com/blog/cafes-in-jaipur/",
  },
  {
    id: "auberge", name: "Cafe Auberge", area: "Civil Lines",
    costForTwo: 1000, hours: null, pureVeg: false, googlePlaceId: null,
    detailsUrl: "https://magicpin.in/blog/cafes-in-jaipur/",
  },
  {
    id: "brown-sugar", name: "Brown Sugar", mentionedAs: "Brown Sugar Cafe and Lounge", area: "C-Scheme",
    costForTwo: 600, hours: null, pureVeg: false, googlePlaceId: null,
    detailsUrl: "https://traveltriangle.com/blog/cafes-in-jaipur/",
  },
  {
    id: "khunteta", name: "Khunteta Kachori", area: "Kishanpol Bazaar",
    costForTwo: null, hours: null, pureVeg: false, googlePlaceId: null, detailsUrl: null,
  },
  {
    id: "mahaveer", name: "Mahaveer Rabri Bhandar", area: "Chandpole Bazaar",
    costForTwo: null, hours: null, pureVeg: false, googlePlaceId: null, detailsUrl: null,
  },
  {
    id: "kalkatta", name: "Kalkatta Chaat Bhandar", area: "Behind the High Court",
    costForTwo: null, hours: null, pureVeg: false, googlePlaceId: null, detailsUrl: null,
  },
  {
    id: "gopal-singh", name: "Gopal Singh Patasiwala", area: "Ram Niwas Garden",
    costForTwo: null, hours: null, pureVeg: false, googlePlaceId: null, detailsUrl: null,
  },
  {
    id: "town", name: "Town Coffee", area: "C-Scheme",
    costForTwo: null, hours: null, pureVeg: false, googlePlaceId: null, detailsUrl: null,
  },
  {
    id: "sutra", name: "Coffee Sutra", area: "C-Scheme",
    costForTwo: null, hours: null, pureVeg: false, googlePlaceId: null, detailsUrl: null,
  },
  {
    id: "the-usual", name: "The Usual", area: "Dhuleshwar Garden",
    costForTwo: null, hours: null, pureVeg: false, googlePlaceId: null, detailsUrl: null,
  },
  {
    id: "khole-ke-hanuman", name: "Khole Ke Hanuman Ji", area: "Laxman Dungri",
    costForTwo: null, hours: null, pureVeg: false, googlePlaceId: null, detailsUrl: null,
  },
];

/**
 * The dish board. `dish` must match the name in mentions.json, unless it's our own
 * pick. Own picks say so on the page and never count towards a score.
 */
export const mustTries: MustTry[] = [
  { group: "classics", restaurantId: "rawat", dish: "Pyaaz kachori", reason: "Flaky, blistered pastry packed with sweet-spiced onion." },
  { group: "classics", restaurantId: "lassiwala", dish: "Lassi", reason: "Thick curd lassi in a clay kulhad, under a slab of malai." },
  { group: "classics", restaurantId: "lmb", dish: "Ghewar", reason: "Honeycomb disc of fried batter, soaked in syrup." },
  { group: "classics", restaurantId: "handi", dish: "Laal maas", reason: "Slow-cooked mutton in a fiery red chilli gravy." },
  { group: "classics", restaurantId: "pandit-kulfi", dish: "Kulfi", reason: "Dense frozen milk, a short walk from Hawa Mahal." },
  { group: "classics", restaurantId: "samrat", dish: "Samosa", reason: "A breakfast order here, with hot jalebi on the side." },
  { group: "classics", restaurantId: "gulab-ji", dish: "Chai", reason: "One kind of tea, poured from early morning." },
  { group: "classics", restaurantId: "rawat", dish: "Mawa kachori", reason: "The sweet one: a fried shell filled with mawa." },
  { group: "classics", restaurantId: "khunteta", dish: "Aloo kachori", reason: "A very spicy potato filling, and few travellers know about it." },
  { group: "classics", restaurantId: "mahaveer", dish: "Rabri", reason: "Sweet milk, cooked down until it's thick and creamy." },
  { group: "classics", restaurantId: "kalkatta", dish: "Dahi vada", reason: "Soft lentil dumplings under cool curd." },
  { group: "classics", restaurantId: "gopal-singh", dish: "Golgappa", reason: "Crisp shells filled with spiced water." },
  { group: "classics", restaurantId: "khole-ke-hanuman", dish: "Dal baati churma", reason: "A hillside temple whose kitchens cook it for big feasts, village style." },
  { group: "cafes", restaurantId: "curious-life", dish: "Coffee", reason: "Single-origin beans, roasted in-house and brewed your way." },
  { group: "cafes", restaurantId: "tapri", dish: "Chai", reason: "Masala, kesar or adrak, up on a rooftop." },
  { group: "cafes", restaurantId: "sutra", dish: "Cortado", reason: "Espresso softened with a little warm milk.", ownPick: "the Vietnamese coffee" },
  { group: "cafes", restaurantId: "the-usual", dish: "Cranberry espresso tonic", reason: "Espresso over tonic: fruity, fizzy and strong." },
  { group: "cafes", restaurantId: "town", dish: "Vietnamese coffee", reason: "Come for the coffee and stay to eat.", ownPick: "the food, which is smashing" },
];

/** Opened recently, according to guides that covered them as new in 2026. */
export const newPlaces: Restaurant["id"][] = ["sawai", "nola", "chor-bizarre"];

/** Left off the list, because a Reddit user says they have closed. One guide still includes KaCoBa. */
export const possiblyClosed = ["KaCoBa", "Cafe Cuba"];

/**
 * Places the guides recommend but a local reviewer was let down by. The reviews
 * are one person's view from 2024, put in our own words, so never present them
 * as proof that a place got worse.
 */
export const debated: Debated[] = [
  {
    restaurantId: "tapri",
    praise: "Masala chai, tadka Maggi and khakra pizza.",
    criticism: "Overpriced Maggi, and noisy.",
    criticismUrl: "https://www.reddit.com/r/jaipur/comments/1hew7xs/",
  },
  {
    restaurantId: "bagh",
    praise: "Laal maas, dal makhani and mutton chapli kebab.",
    criticism: "Lovely setting, but disliked the service and the ₹3,000 minimum order.",
    criticismUrl: "https://www.reddit.com/r/jaipur/comments/1hew7xs/",
  },
  {
    restaurantId: "quaint",
    praise: "Sourdough toast, waffles and hibiscus iced tea.",
    criticism: "Great outdoors, but short-staffed, with overpriced and middling food.",
    criticismUrl: "https://www.reddit.com/r/jaipur/comments/1f76f1f/",
  },
  {
    restaurantId: "lazy-mojo",
    praise: "Baked nachos, masala lemonade and pasta.",
    criticism: "Noisy, bland and expensive, though they later heard it had improved.",
    criticismUrl: "https://www.reddit.com/r/jaipur/comments/1f76f1f/",
  },
  {
    restaurantId: "anokhi",
    praise: "Bagels, coffee cake and sandwiches.",
    criticism: "Overpriced, with food served cold.",
    criticismUrl: "https://www.reddit.com/r/jaipur/comments/1hew7xs/",
  },
  {
    restaurantId: "brown-sugar",
    praise: "Pizza, pasta and the KitKat shake.",
    criticism: "Poor snacks and decent pastries.",
    criticismUrl: "https://www.reddit.com/r/jaipur/comments/1hew7xs/",
  },
  {
    restaurantId: "auberge",
    praise: "Listed as a café to try, with no dish singled out.",
    criticism: "Calm, unusual setting, but weak and overpriced food.",
    criticismUrl: "https://www.reddit.com/r/jaipur/comments/1hew7xs/",
  },
];

/** A walk through the old walled city, in order. */
export const oldCityStops: TrailStop[] = [
  {
    restaurantId: "samrat", at: [26.9205, 75.8221], times: ["morning"], order: "Jalebi & samosa",
    note: "Start with hot jalebi, samosas and bread pakora at one of the walled city's most popular breakfast counters.",
    tip: "Come at breakfast, when it's busiest. If you're back later in the day, try the golgappa and papdi chaat.",
  },
  {
    restaurantId: "rahul", at: [26.9186, 75.8243], times: ["afternoon"], order: "Aloo tikki & dahi vada",
    note: "Duck into the market lane of Gopalji Ka Rasta for crisp aloo tikki and cool, soft dahi vada.",
    tip: "It's a stall, so expect to stand. Browse the open-air market in the same lane while you eat.",
  },
  {
    restaurantId: "lmb", at: [26.921, 75.8268], times: ["morning", "afternoon"], order: "Ghewar",
    note: "Johari Bazaar's landmark sweet house. Grab ghewar at the counter or sit down for a full Rajasthani thali.",
    tip: "No room for a thali? The kachoris and ghewar from the sweet counter are what most guides send you for.",
  },
  {
    restaurantId: "johri", at: [26.9178, 75.8271], times: ["evening"], order: "Sangri tikki & soya keema baati",
    note: "Step out of the bazaar into a 19th-century haveli for cocktails and modern vegetarian Rajasthani plates.",
    tip: "Tables are by reservation only, and the kitchen closes between lunch and dinner.",
  },
  {
    restaurantId: "baradari", at: [26.9258, 75.8236], times: ["evening"], order: "Cheese pyaaz kachori & lamb chops",
    note: "Finish inside the City Palace grounds with tandoori lamb chops, beetroot tikki and a cheese-filled pyaaz kachori.",
    tip: "Enter from Gate 2 at Jaleb Chowk. It isn't cheap, so come for the setting as much as the food.",
  },
];
