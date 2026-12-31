import { useCycle } from "@hooks/useCycle";
import { useOnScreen } from "@hooks/useOnScreen";
import { useRef } from "react";
import { Panel } from "./shared/Panel";
import { c, mono } from "./shared/palette";

const home = (label: string, sub: string, accent: string, active: boolean) => (
	<div
		style={{
			flex: 1,
			border: `1px solid ${active ? accent : c.line}`,
			borderRadius: 12,
			background: c.panel,
			padding: "16px 18px",
			transition: "border-color .5s ease, box-shadow .5s ease",
			boxShadow: active ? `0 0 24px -8px ${accent}` : "none",
		}}
	>
		<div
			style={{
				fontFamily: mono,
				fontSize: 10,
				letterSpacing: ".16em",
				textTransform: "uppercase",
				color: active ? accent : c.muted,
				transition: "color .5s ease",
				marginBottom: 8,
			}}
		>
			{label}
		</div>
		<div style={{ fontSize: 13, color: c.text, fontWeight: 600 }}>{sub}</div>
		<div
			style={{
				marginTop: 10,
				height: 6,
				borderRadius: 3,
				background: c.bg,
				overflow: "hidden",
			}}
		>
			<div
				style={{
					height: "100%",
					width: active ? "100%" : "0%",
					background: accent,
					transition: "width .8s cubic-bezier(.2,.8,.2,1)",
				}}
			/>
		</div>
	</div>
);

export default function TwoHomes() {
	const ref = useRef<HTMLDivElement>(null);
	const onScreen = useOnScreen(ref);

	const [beat] = useCycle(2, 1600, { running: onScreen });

	return (
		<Panel ref={ref} title="One source · two homes" titleGap={16}>
			<div
				style={{
					margin: "0 auto 6px",
					maxWidth: 260,
					textAlign: "center",
					border: `1px solid ${c.purple}`,
					borderRadius: 10,
					background: "rgba(187,154,247,.08)",
					padding: "8px 14px",
					fontFamily: mono,
					fontSize: 13,
					color: c.purple,
				}}
			>
				{"<Pulse />"} · source
			</div>

			<div
				style={{
					display: "flex",
					justifyContent: "space-around",
					height: 26,
					position: "relative",
				}}
			>
				{[0, 1].map((i) => (
					<div
						key={i}
						style={{
							width: 8,
							height: 8,
							borderRadius: "50%",
							background: beat === i ? c.blue : c.line,
							boxShadow: beat === i ? `0 0 12px 2px ${c.blue}` : "none",
							transform: `translateY(${beat === i ? 12 : 0}px)`,
							transition:
								"background .6s cubic-bezier(.5,0,.4,1), box-shadow .6s cubic-bezier(.5,0,.4,1), transform .6s cubic-bezier(.5,0,.4,1)",
						}}
					/>
				))}
			</div>

			<div style={{ display: "flex", gap: 14 }}>
				{home("Editor · Convex", "in-browser eval", c.blue, beat === 0)}
				{home("Repo · .tsx", "compiled at build", c.green, beat === 1)}
			</div>

			<div
				style={{
					marginTop: 14,
					textAlign: "center",
					fontSize: 12.5,
					color: c.muted,
				}}
			>
				renders NOW while you write · and again on the live site
			</div>
		</Panel>
	);
}
