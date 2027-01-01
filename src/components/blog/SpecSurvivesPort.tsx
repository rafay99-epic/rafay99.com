import { useCycle } from "@hooks/useCycle";
import { useInView } from "@hooks/useInView";
import { useOnScreen } from "@hooks/useOnScreen";
import { useStyleSheet } from "@hooks/useStyleSheet";
import { c } from "./shared/palette";
import { panelCss } from "./shared/panelCss";

interface Port {
	name: string;
	sub: string;
}

const CSS = `${panelCss(".ts", "ts", 16)}
.ts { --ts-blue: ${c.blue}; --ts-teal: ${c.teal}; --ts-glow: rgba(115,218,202,.5); }
.ts-spec-wrap { display:grid; gap:10px; }
.ts-spec-bar { border:1px solid var(--ts-teal); border-radius:11px;
  background:rgba(115,218,202,.06); padding:13px 16px;
  display:flex; align-items:center; justify-content:space-between;
  box-shadow:0 0 24px -10px var(--ts-glow); }
.ts-spec-bar b { font-size:14px; }
.ts-spec-bar span { font-family:ui-monospace,Menlo,monospace; font-size:12px; color:var(--ts-teal); }
.ts-invariant { text-align:center; font-size:11px; color:var(--ts-muted); font-style:italic; }
.ts-langs { display:grid; grid-template-columns:repeat(3,1fr); gap:10px; }
.ts-lang { border:1px solid var(--ts-line); border-radius:11px; padding:16px 12px;
  background:var(--ts-panel); text-align:center; transition:all .45s ease; opacity:.4; }
.ts-lang.on { opacity:1; border-color:var(--ts-blue);
  box-shadow:0 0 22px -9px var(--ts-blue); transform:translateY(-2px); }
.ts-lang-name { font-size:15px; font-weight:700; }
.ts-lang-sub { font-size:11px; color:var(--ts-muted); margin-top:3px; }
.ts-morph { text-align:center; color:var(--ts-muted); font-size:13px; }
@media (max-width:560px) { .ts-langs { grid-template-columns:1fr; } }
`;

const PORTS: readonly Port[] = [
	{ name: "Zig", sub: "where Bun started" },
	{ name: "Rust", sub: "where it landed" },
	{ name: "next?", sub: "whatever comes" },
];

export default function SpecSurvivesPort() {
	useStyleSheet("ts-spec-survives-styles", CSS);
	const { ref, inView } = useInView<HTMLDivElement>(0.3);
	const onScreen = useOnScreen(ref);

	const [i] = useCycle(PORTS.length, 1600, { running: inView && onScreen });

	return (
		<div className={`ts ${inView ? "ts-in" : ""}`} ref={ref}>
			<p className="ts-cap">The invariant · what actually survives a rewrite</p>
			<div className="ts-spec-wrap ts-rise">
				<div className="ts-spec-bar">
					<b>The test suite — the spec</b>
					<span>constant · never ports</span>
				</div>
				<div className="ts-invariant">
					↓ every implementation below must satisfy the same suite above ↓
				</div>
				<div className="ts-langs">
					{PORTS.map((p, idx) => (
						<div key={p.name} className={`ts-lang ${idx === i ? "on" : ""}`}>
							<div className="ts-lang-name">{p.name}</div>
							<div className="ts-lang-sub">{p.sub}</div>
						</div>
					))}
				</div>
				<div className="ts-morph ts-mono">
					implementation is disposable — the spec is the product
				</div>
			</div>
		</div>
	);
}
