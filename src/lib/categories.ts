/** What a place is good for, worked out from the dishes the guides name there. */
export const CATEGORIES = [
  { id: "snacks", label: "Kachori & snacks", dish: /kachori|samosa|vada|chaat|aloo tikki|chole tikki|golgappa|pakoda|pav|poha|mirchi|cheela|pakwan|jhalmuri/i },
  { id: "sweets", label: "Sweets", dish: /ghewar|jalebi|kulfi|rabri|pheeni|mawa|falooda|sakri|paan|rasgulla|shrikhand/i },
  { id: "chai", label: "Chai & lassi", dish: /chai|lassi|chaas/i },
  { id: "coffee", label: "Coffee", dish: /coffee|latte|espresso|cortado|cold brew|pour-over|cappuccino|americano|flat white|long black/i },
  { id: "mains", label: "Rajasthani mains", dish: /thali|maas|baati|sangri|gatte|bejad/i },
] as const;

export type CategoryId = (typeof CATEGORIES)[number]["id"];

export const isIn = (dish: string, id: CategoryId) => CATEGORIES.some((c) => c.id === id && c.dish.test(dish));
export const categoriesOf = (dishes: string[]): CategoryId[] =>
  CATEGORIES.filter(({ dish }) => dishes.some((name) => dish.test(name))).map(({ id }) => id);
