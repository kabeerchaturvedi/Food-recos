/** Filter and craving pills share one look. */
export const pill = (active: boolean) =>
  `inline-flex items-center rounded-full border px-4 py-2 text-label-lg transition-colors duration-140 ease-standard ${
    active
      ? "border-primary bg-primary text-on-primary"
      : "border-outline-variant bg-surface-lowest text-on-surface hover:bg-surface-container"
  }`;
