export const rupeesForTwo = (cost: number) => `₹${cost.toLocaleString("en-IN")} for two`;

export const recommend = (count: number) => `${count} ${count === 1 ? "recommends" : "recommend"} it`;

/** Lines may break between facts, but not inside "8 AM – 11 PM". */
export const joinFacts = (facts: (string | null | false)[]) =>
  facts.filter((fact) => typeof fact === "string" && fact !== "").map((fact) => String(fact).replaceAll(" ", "\u00a0")).join(" · ");
