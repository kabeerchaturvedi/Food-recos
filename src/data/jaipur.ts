import type { Craving, Debated, Dish, Pick, Restaurant, Trail } from "@/types/food";

/**
 * The places and dishes featured on the site, written by hand from the guides
 * in mentions.json. Hours and costs are only filled in where a published
 * page gives them (see `detailsUrl`), so leave them null rather than guess.
 */
export const restaurants: Restaurant[] = [
  {
    id: "rawat", slug: "rawat-mishthan-bhandar", name: "Rawat Mishthan Bhandar", area: "Station Road",
    costForTwo: 200, hours: null, pureVeg: false, googlePlaceId: null,
    detailsUrl: "https://lbb.in/delhi/jaipur-street-food",
  },
  {
    id: "lassiwala", slug: "lassiwala", name: "Lassiwala (Kishan Lal)", area: "MI Road",
    mentionedAs: "Lassiwala (Kishan Lal Govind Narain Agarwal)",
    costForTwo: null, hours: "7 AM – 4 PM", pureVeg: false, googlePlaceId: null,
    detailsUrl: "https://www.knocksense.com/75-years-running-jaipurs-lassiwala-is-here-to-save-you-from-the-summer-heat",
  },
  {
    id: "lmb", slug: "laxmi-mishthan-bhandar", name: "Laxmi Mishthan Bhandar (LMB)", area: "Johari Bazaar",
    costForTwo: 1000, hours: "8 AM – 11 PM", pureVeg: false, googlePlaceId: null,
    detailsUrl: "https://www.eazydiner.com/jaipur/laxmi-mishthan-bhandar-pink-city-jaipur-645073",
  },
  {
    id: "handi", slug: "handi", name: "Handi Restaurant", mentionedAs: "Handi", area: "MI Road",
    costForTwo: 1200, hours: "12 – 3:30 PM, 6 – 11 PM", pureVeg: false, googlePlaceId: null,
    detailsUrl: "https://www.eazydiner.com/jaipur/handi-restaurant-mi-road-jaipur-647940",
  },
  {
    id: "gulab-ji", slug: "gulab-ji-chaiwala", name: "Gulab Ji Chaiwala", area: "MI Road",
    costForTwo: null, hours: "Opens around 5 AM", pureVeg: false, googlePlaceId: null,
    detailsUrl: "https://inditales.com/street-food-in-jaipur/",
  },
  {
    id: "samrat", slug: "samrat", name: "Samrat Restaurant", mentionedAs: "Samrat", area: "Chaura Rasta",
    costForTwo: null, hours: null, pureVeg: false, googlePlaceId: null, detailsUrl: null,
  },
  {
    id: "rahul", slug: "rahul-chaat-bhandar", name: "Rahul Chaat Bhandar", area: "Gopalji Ka Rasta",
    costForTwo: null, hours: null, pureVeg: false, googlePlaceId: null, detailsUrl: null,
  },
  {
    id: "johri", slug: "the-johri", name: "The Johri", area: "Johari Bazaar",
    costForTwo: 2000, hours: "1 – 5 PM, 7 – 11:30 PM", pureVeg: true, googlePlaceId: null,
    detailsUrl: "https://www.timeout.com/india/restaurants/best-restaurants-jaipur",
  },
  {
    id: "baradari", slug: "baradari", name: "Baradari (City Palace)", mentionedAs: "Baradari", area: "Jaleb Chowk",
    costForTwo: 2000, hours: "11 AM – 11 PM", pureVeg: false, googlePlaceId: null,
    detailsUrl: "https://www.eazydiner.com/jaipur/the-baradari-pink-city-jaipur-646628",
  },
  {
    id: "curious-life", slug: "curious-life-coffee-roasters", name: "Curious Life Coffee Roasters", area: "C-Scheme",
    costForTwo: 450, hours: null, pureVeg: false, googlePlaceId: null,
    detailsUrl: "https://traveltriangle.com/blog/cafes-in-jaipur/",
  },
  {
    id: "sawai", slug: "the-sawai", name: "The Sawai", area: "Malviya Nagar",
    costForTwo: 2500, hours: null, pureVeg: false, googlePlaceId: null,
    detailsUrl: "https://oteats.outlooktraveller.com/features/guides/check-out-this-list-for-jaipurs-newest-restaurant-openings",
  },
  {
    id: "nola", slug: "cafe-nola", name: "Café Nola", area: "Malviya Nagar",
    costForTwo: 800, hours: "9 AM – 11 PM", pureVeg: false, googlePlaceId: null,
    detailsUrl: "https://curlytales.com/india/food/new-restaurants-across-india-that-have-foodies-ready-to-cancel-their-old-favourites/",
  },
  {
    id: "chor-bizarre", slug: "chor-bizarre", name: "Chor Bizarre", area: "Tonk Road",
    costForTwo: 4000, hours: null, pureVeg: false, googlePlaceId: null,
    detailsUrl: "https://oteats.outlooktraveller.com/features/guides/check-out-this-list-for-jaipurs-newest-restaurant-openings",
  },
  {
    id: "anokhi", slug: "anokhi-cafe", name: "Anokhi Café", area: "C-Scheme",
    costForTwo: 750, hours: null, pureVeg: false, googlePlaceId: null,
    detailsUrl: "https://traveltriangle.com/blog/cafes-in-jaipur/",
  },
  {
    id: "tapri", slug: "tapri-central", name: "Tapri Central", area: "C-Scheme",
    costForTwo: 1000, hours: null, pureVeg: false, googlePlaceId: null,
    detailsUrl: "https://www.timeout.com/india/restaurants/best-restaurants-jaipur",
  },
  {
    id: "quaint", slug: "cafe-quaint", name: "Café Quaint", area: "Jawahar Kala Kendra",
    costForTwo: 600, hours: null, pureVeg: false, googlePlaceId: null,
    detailsUrl: "https://traveltriangle.com/blog/cafes-in-jaipur/",
  },
  {
    id: "bagh", slug: "once-upon-a-time-at-the-bagh", name: "Once Upon a Time at The Bagh", area: "Vidyadhar Bagh",
    costForTwo: 3000, hours: null, pureVeg: false, googlePlaceId: null,
    detailsUrl: "https://www.timeout.com/india/restaurants/best-restaurants-jaipur",
  },
  {
    id: "lazy-mojo", slug: "cafe-lazy-mojo", name: "Cafe Lazy Mojo", area: "Malviya Nagar",
    costForTwo: 700, hours: null, pureVeg: false, googlePlaceId: null,
    detailsUrl: "https://traveltriangle.com/blog/cafes-in-jaipur/",
  },
  {
    id: "auberge", slug: "cafe-auberge", name: "Cafe Auberge", area: "Civil Lines",
    costForTwo: 1000, hours: null, pureVeg: false, googlePlaceId: null,
    detailsUrl: "https://magicpin.in/blog/cafes-in-jaipur/",
  },
  {
    id: "brown-sugar", slug: "brown-sugar", name: "Brown Sugar", mentionedAs: "Brown Sugar Cafe and Lounge", area: "C-Scheme",
    costForTwo: 600, hours: null, pureVeg: false, googlePlaceId: null,
    detailsUrl: "https://traveltriangle.com/blog/cafes-in-jaipur/",
  },
];

/** `name` must match the dish name in mentions.json, or the dish gets no score. */
export const dishes: Dish[] = [
  {
    id: "rawat-pyaaz-kachori", slug: "pyaaz-kachori", restaurantId: "rawat", name: "Pyaaz kachori",
    category: "snack", diet: "veg", spice: 2, bestTime: "morning", price: null,
    reason: "Flaky, blistered pastry packed with sweet-spiced onion.", photo: null, scene: "kachori", mustTry: true,
  },
  {
    id: "lassiwala-lassi", slug: "lassi", restaurantId: "lassiwala", name: "Lassi",
    category: "drink", diet: "veg", spice: 0, bestTime: "morning", price: null,
    reason: "Thick curd lassi in a clay kulhad, under a slab of malai.", photo: null, scene: "lassi", mustTry: true,
  },
  {
    id: "lmb-ghewar", slug: "ghewar", restaurantId: "lmb", name: "Ghewar",
    category: "sweet", diet: "veg", spice: 0, bestTime: "any", price: null,
    reason: "Honeycomb disc of fried batter, soaked in syrup.", photo: null, scene: "ghewar", mustTry: true,
  },
  {
    id: "handi-laal-maas", slug: "laal-maas", restaurantId: "handi", name: "Laal maas",
    category: "main", diet: "non-veg", spice: 3, bestTime: "evening", price: null,
    reason: "Slow-cooked mutton in a fiery red chilli gravy.", photo: null, scene: "curry", mustTry: true,
  },
];

export const cravings: Craving[] = [
  {
    restaurantId: "rawat", label: "Pyaaz Kachori", order: "Pyaaz kachori", scene: "kachori", badge: "BUSIEST IN THE MORNING",
    note: "Crisp, blistered pastry stuffed with sweet-spiced onions. Go early to beat the crowd, and order fresh at the counter.",
  },
  {
    restaurantId: "lassiwala", label: "Kulhad Lassi", order: "Lassi", scene: "lassi", badge: "GONE BY 4 PM",
    note: "Thick lassi crowned with malai in earthy clay kulhads. Look strictly for Shop 312, and come before it sells out.",
  },
  {
    restaurantId: "rahul", label: "Aloo Tikki", order: "Aloo tikki", scene: "chaat", badge: "SERVED IN LEAF BOWLS",
    note: "Hot aloo tikki and cool dahi vada, handed over in dried-leaf bowls in a narrow Old City market lane.",
  },
  {
    restaurantId: "curious-life", label: "Specialty Coffee", order: "Coffee", scene: "coffee", badge: "C-SCHEME ROASTERS",
    note: "A coffee roaster first and a café second. Pair a cup with the masala omelette or avocado toast.",
  },
];

/** New in 2026, according to the guides that cover them. */
export const openings: Pick[] = [
  {
    restaurantId: "sawai", order: "Sawai laal maas", scene: "haveli",
    note: "A modern Rajasthani dining room on JLN Marg, plating laal maas with khamiri roti and a Raj kachori of its own.",
  },
  {
    restaurantId: "nola", order: "Cold foam coffee", scene: "coffee",
    note: "All-day café opposite Clarks Amer, with viennoiserie baked daily and coffees built on Indian beans.",
  },
  {
    restaurantId: "chor-bizarre", order: "Goshtaba", scene: "curry",
    note: "The Kashmiri classic lands at InterContinental Jaipur with tabak maaz, dum aloo and junglee maas.",
  },
];

export const featuredGem: Pick & { eyebrow: string } = {
  restaurantId: "lassiwala", order: "Lassi", scene: "lassi", eyebrow: "SHOP 312 · SINCE 1944",
  note: "Look for Shop 312 on MI Road. Thick sweet lassi crowned with malai in clay kulhads, poured until the day's batch runs out.",
};

export const gems: Pick[] = [
  {
    restaurantId: "gulab-ji", order: "Masala chai", scene: "chai",
    note: "Masala chai and toasted bun maska near Ganpati Plaza, for Jaipur's earliest risers.",
  },
  {
    restaurantId: "handi", order: "Laal maas", scene: "curry",
    note: "Slow-cooked handi maas, fiery laal maas and kebabs. It's a busy one, so book a couple of days ahead.",
  },
];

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

export const OLD_CITY = "old-city-johari-bazaar";

export const trails: Trail[] = [
  {
    slug: OLD_CITY, name: "Old City & Johari Bazaar",
    summary: "Morning jalebi, hidden chaat lanes, honeycomb ghewar, and palace courtyards.",
    areas: ["Johari Bazaar", "Chaura Rasta", "Gopalji Ka Rasta", "City Palace"],
    stops: [
      {
        restaurantId: "samrat", times: ["morning"], badge: "MORNING PICK", order: "Jalebi & samosa", scene: "jalebi",
        note: "Start with hot jalebi, samosas and bread pakora at one of the walled city's most popular breakfast counters.",
        tip: "Come at breakfast, when it's busiest. If you're back later in the day, try the golgappa and papdi chaat.",
      },
      {
        restaurantId: "rahul", times: ["afternoon"], badge: "AFTERNOON CHAAT", order: "Aloo tikki & dahi vada", scene: "chaat",
        note: "Duck into the market lane of Gopalji Ka Rasta for crisp aloo tikki and cool, soft dahi vada.",
        tip: "It's a stall, so expect to stand. Browse the open-air market in the same lane while you eat.",
      },
      {
        restaurantId: "lmb", times: ["morning", "afternoon"], badge: "HERITAGE MITHAI", order: "Paneer ghewar", scene: "ghewar",
        note: "Johari Bazaar's landmark sweet house. Grab ghewar at the counter or sit down for a full Rajasthani thali.",
        tip: "No room for a thali? The kachoris and ghewar from the sweet counter are what most guides send you for.",
      },
      {
        restaurantId: "johri", times: ["evening"], badge: "HAVELI DINING", order: "Sangri tikki & soya keema baati", scene: "haveli",
        note: "Step out of the bazaar into a 19th-century haveli for cocktails and modern vegetarian Rajasthani plates.",
        tip: "Tables are by reservation only, and the kitchen closes between lunch and dinner.",
      },
      {
        restaurantId: "baradari", times: ["evening"], badge: "PALACE COURTYARD", order: "Cheese pyaaz kachori & lamb chops", scene: "bazaar",
        note: "Finish inside the City Palace grounds with tandoori lamb chops, beetroot tikki and a cheese-filled pyaaz kachori.",
        tip: "Enter from Gate 2 at Jaleb Chowk. It isn't cheap, so come for the setting as much as the food.",
      },
    ],
  },
  {
    slug: "mi-road-classics", name: "MI Road Classics", areas: ["MI Road"], stops: [],
    summary: "Kulhad lassi since 1944, slow-cooked handi maas, and chai before sunrise.",
  },
  {
    slug: "c-scheme-roasters", name: "C-Scheme Roasters", areas: ["C-Scheme"], stops: [],
    summary: "Coffee roasters, chai houses, and all-day cafés.",
  },
  {
    slug: "civil-lines-courtyards", name: "Civil Lines Courtyards", areas: ["Civil Lines"], stops: [],
    summary: "Laal maas dinners, patisseries, and easygoing bistros.",
  },
];
