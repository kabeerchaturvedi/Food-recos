export const THEME_KEY = "theme";

/** Runs before the first paint, so a saved choice never flashes the other theme. */
export const THEME_SCRIPT = `try{const t=localStorage.getItem("${THEME_KEY}");if(t==="dark"||t==="light")document.documentElement.dataset.theme=t}catch{}`;
