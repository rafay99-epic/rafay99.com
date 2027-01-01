import { c } from "./palette";

/**
 * Base stylesheet for the class-based diagrams: frame, faint grid, caption and
 * the rise-in entrance. `root` is the wrapper selector and `p` the class and
 * variable prefix, so `panelCss(".ts", "ts")` styles `.ts-cap` and `.ts-rise`.
 */
export const panelCss = (root: string, p: "hx" | "ts", capGap = 14) => `
${root} {
  --${p}-bg: ${c.bg};
  --${p}-panel: ${c.panel};
  --${p}-line: ${c.line};
  --${p}-text: ${c.text};
  --${p}-muted: ${c.muted};
  color: var(--${p}-text);
  background: var(--${p}-bg);
  border: 1px solid var(--${p}-line);
  border-radius: 16px;
  padding: 26px 22px;
  margin: 2rem 0;
  font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
  position: relative;
  overflow: hidden;
}
${root} * { box-sizing: border-box; }
${root}::before {
  content: "";
  position: absolute; inset: 0;
  background-image:
    linear-gradient(var(--${p}-line) 1px, transparent 1px),
    linear-gradient(90deg, var(--${p}-line) 1px, transparent 1px);
  background-size: 26px 26px;
  opacity: .05;
  pointer-events: none;
}
${root} .${p}-mono { font-family: ui-monospace, "SF Mono", "JetBrains Mono", Menlo, monospace; }
${root} .${p}-cap {
  font-family: ui-monospace, "SF Mono", Menlo, monospace;
  font-size: 11px; letter-spacing: .14em; text-transform: uppercase;
  color: var(--${p}-muted); margin: 0 0 ${capGap}px;
}
${root} .${p}-rise { opacity: 0; transform: translateY(14px); }
${root}.${p}-in .${p}-rise {
  opacity: 1; transform: none;
  transition: opacity .5s ease, transform .55s cubic-bezier(.2,.9,.25,1.1);
}
@media (prefers-reduced-motion: reduce) {
  ${root} .${p}-rise, ${root}.${p}-in .${p}-rise { opacity: 1; transform: none; transition: none; }
}
`;
