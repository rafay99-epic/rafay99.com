/**
 * Tokyo Night hex values for the blog diagrams. They need raw hex, not CSS
 * variables, because several diagrams append an alpha suffix (`${c.blue}22`).
 * Keep in sync with `src/styles/theme.css`;
 * `sunken`, `muted` and `teal` exist only here.
 */
export const c = {
	bg: "#1a1b26",
	sunken: "#16161e",
	panel: "#24283b",
	line: "#3b4261",
	text: "#c0caf5",
	muted: "#737aa2",
	blue: "#7aa2f7",
	cyan: "#7dcfff",
	purple: "#bb9af7",
	green: "#9ece6a",
	teal: "#73daca",
	yellow: "#e0af68",
	orange: "#ff9e64",
	red: "#f7768e",
} as const;

export const mono = "ui-monospace, Menlo, monospace";
export const sans = "ui-sans-serif, system-ui, sans-serif";
