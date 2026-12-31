import { useCycle } from "@hooks/useCycle";
import { useInView } from "@hooks/useInView";
import { useOnScreen } from "@hooks/useOnScreen";
import { useStyleSheet } from "@hooks/useStyleSheet";
import { c } from "./shared/palette";
import { panelCss } from "./shared/panelCss";

const CSS = `${panelCss(".ts", "ts", 16)}
.ts { --ts-teal: ${c.teal}; --ts-amber: ${c.yellow}; }
.ts-scale { display:grid; grid-template-columns:1fr 1fr; gap:16px; }
.ts-col { border:1px solid var(--ts-line); border-radius:12px; padding:16px;
  background:var(--ts-panel); display:flex; flex-direction:column; }
.ts-col-h { display:flex; align-items:baseline; justify-content:space-between; margin-bottom:12px; }
.ts-col-h b { font-size:14.5px; }
.ts-tag { font-family:ui-monospace,Menlo,monospace; font-size:10.5px; padding:2px 7px; border-radius:6px; }
.ts-tag.cheap { color:var(--ts-amber); border:1px solid var(--ts-amber); }
.ts-tag.moat { color:var(--ts-teal); border:1px solid var(--ts-teal); }
.ts-bars { display:flex; align-items:flex-end; gap:5px; height:92px; }
.ts-bar { flex:1; border-radius:4px 4px 0 0; transition:height .5s cubic-bezier(.4,0,.2,1); }
.ts-bar.code { background:linear-gradient(180deg,var(--ts-amber),rgba(224,175,104,.25)); }
.ts-bar.test { background:linear-gradient(180deg,var(--ts-teal),rgba(115,218,202,.2)); }
.ts-col-f { margin-top:12px; font-size:12px; color:var(--ts-muted); line-height:1.5; }
.ts-price { font-family:ui-monospace,Menlo,monospace; font-weight:700; }
.ts-price.down { color:var(--ts-amber); }
.ts-price.up { color:var(--ts-teal); }
@media (max-width:560px) { .ts-scale { grid-template-columns:1fr; } }
@media (prefers-reduced-motion: reduce) { .ts-bar { transition:none; } }
`;

const TEST_BARS: readonly number[] = [34, 44, 52, 61, 70, 80, 90];
const CODE_BAR_IDS = [
	"code-bar-1",
	"code-bar-2",
	"code-bar-3",
	"code-bar-4",
	"code-bar-5",
	"code-bar-6",
	"code-bar-7",
] as const;

export default function CodeVsTests() {
	useStyleSheet("ts-code-vs-tests-styles", CSS);
	const { ref, inView } = useInView<HTMLDivElement>(0.3);
	const onScreen = useOnScreen(ref);

	const [t] = useCycle(60, 90, { running: inView && onScreen });

	const codeBars = CODE_BAR_IDS.map((id, i) => ({
		id,
		height: 30 + ((i * 13 + t * 6) % 60),
	}));

	return (
		<div className={`ts ${inView ? "ts-in" : ""}`} ref={ref}>
			<p className="ts-cap">The value inversion · price per line, over time</p>
			<div className="ts-scale ts-rise">
				<div className="ts-col">
					<div className="ts-col-h">
						<b>Code</b>
						<span className="ts-tag cheap">FIREHOSE</span>
					</div>
					<div className="ts-bars">
						{codeBars.map(({ id, height }) => (
							<div
								key={id}
								className="ts-bar code"
								style={{ height: `${height}%` }}
							/>
						))}
					</div>
					<div className="ts-col-f">
						Infinite supply, regenerated on demand. Marginal price{" "}
						<span className="ts-price down">↓ ~$0</span>. A model rewrites it
						over a weekend.
					</div>
				</div>

				<div className="ts-col">
					<div className="ts-col-h">
						<b>The test suite</b>
						<span className="ts-tag moat">MOAT</span>
					</div>
					<div className="ts-bars">
						{TEST_BARS.map((height) => (
							<div
								key={height}
								className="ts-bar test"
								style={{ height: `${height}%` }}
							/>
						))}
					</div>
					<div className="ts-col-f">
						Encodes what "correct" means — every bug you ever hit, frozen. Value{" "}
						<span className="ts-price up">↑ compounds</span>. Nobody can
						regenerate your scars.
					</div>
				</div>
			</div>
		</div>
	);
}
