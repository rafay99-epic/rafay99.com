import { useCycle } from "@hooks/useCycle";
import { useOnScreen } from "@hooks/useOnScreen";
import { useRef } from "react";
import { StatPanel } from "./shared/Panel";
import { c, mono } from "./shared/palette";

const FACTS = [
	{
		label: "shared, framework-agnostic",
		pct: 97,
		color: c.green,
		note: "one #shared/ alias, lint rules forbid importing either framework",
	},
	{
		label: "Next.js specific",
		pct: 3,
		color: c.blue,
		note: "what was left right before the Next.js code got deleted",
	},
	{
		label: "lovable.dev serving path",
		pct: 0.02,
		color: c.purple,
		note: "under 200 lines unique to serving the site on their own platform",
	},
] as const;

export default function SharedCodeSplit() {
	const ref = useRef<HTMLDivElement>(null);
	const onScreen = useOnScreen(ref);
	const [active] = useCycle(FACTS.length, 3000, {
		running: onScreen,
		honorReducedMotion: true,
	});
	const current = FACTS[active] ?? FACTS[0];

	return (
		<StatPanel
			ref={ref}
			title="850K lines · where it lived"
			note="end of migration"
		>
			<div
				style={{
					display: "flex",
					height: 14,
					borderRadius: 7,
					overflow: "hidden",
					border: `1px solid ${c.line}`,
					marginBottom: 20,
				}}
			>
				<div
					style={{
						width: "97%",
						background: c.green,
						opacity: active === 0 ? 0.95 : 0.45,
						transition: "opacity .55s ease",
					}}
				/>
				<div
					style={{
						width: "3%",
						background: c.blue,
						opacity: active === 1 ? 0.95 : 0.45,
						transition: "opacity .55s ease",
					}}
				/>
			</div>

			<div style={{ display: "flex", gap: 20, marginBottom: 20 }}>
				{FACTS.slice(0, 2).map((fact, i) => (
					<div key={fact.label} style={{ display: "flex", gap: 8 }}>
						<span
							style={{
								width: 8,
								height: 8,
								borderRadius: 2,
								background: fact.color,
								marginTop: 4,
								flexShrink: 0,
							}}
						/>
						<span
							style={{
								fontFamily: mono,
								fontSize: 11,
								color: i === active ? c.text : c.muted,
								transition: "color .55s ease",
							}}
						>
							{fact.pct}% {fact.label}
						</span>
					</div>
				))}
			</div>

			<div
				style={{
					borderTop: `1px solid ${c.line}`,
					paddingLeft: 12,
					borderLeft: `2px solid ${current.color}`,
					minHeight: 34,
					display: "flex",
					alignItems: "center",
				}}
			>
				<p
					key={active}
					style={{
						margin: 0,
						fontSize: 12.5,
						lineHeight: 1.5,
						color: c.muted,
						animation: "scs-fade .5s ease both",
					}}
				>
					<strong style={{ color: current.color, fontFamily: mono }}>
						{current.label}
					</strong>{" "}
					— {current.note}
				</p>
			</div>

			<style>{`
        @keyframes scs-fade {
          from { opacity: 0; transform: translateY(3px); }
          to   { opacity: 1; transform: none; }
        }
        @media (prefers-reduced-motion: reduce) {
          [style*="scs-fade"] { animation: none !important; }
        }
      `}</style>
		</StatPanel>
	);
}
