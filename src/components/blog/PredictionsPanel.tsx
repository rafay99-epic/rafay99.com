import { useCycle } from "@hooks/useCycle";
import { useOnScreen } from "@hooks/useOnScreen";
import { useRef } from "react";
import { Panel } from "./shared/Panel";
import { c, mono } from "./shared/palette";

const predictions = [
	{
		number: 1,
		label: "Fable returns",
		detail: "Partially, within weeks — region-locked or US-persons-gated",
		color: c.blue,
	},
	{
		number: 2,
		label: "Global developer market fractures",
		detail:
			"Frontier tier becomes US-citizens-only. The rest of the world reads about it.",
		color: c.red,
	},
	{
		number: 3,
		label: "Competition wins quietly",
		detail:
			"Non-US teams pick models without export controls. The safe procurement choice shifts.",
		color: c.yellow,
	},
	{
		number: 4,
		label: "Safety honesty chills",
		detail:
			"Labs stop loudly warning about dangers. Transparency decreases across the industry.",
		color: c.purple,
	},
	{
		number: 5,
		label: "Capability doesn't disappear",
		detail:
			"Like 90s crypto wars — you can remove the product, not the capability.",
		color: c.teal,
	},
	{
		number: 6,
		label: "Defender asymmetry becomes the norm",
		detail:
			"Open-weight self-hosted models become mandatory IR toolkit components.",
		color: c.green,
	},
];

export default function PredictionsPanel() {
	const ref = useRef<HTMLDivElement>(null);
	const onScreen = useOnScreen(ref);

	const [prediction] = useCycle(predictions.length, 2600, {
		running: onScreen,
	});

	const current = predictions[prediction];
	if (!current) return null;

	return (
		<Panel ref={ref} title="Predictions · what happens next">
			<div
				style={{
					border: `1px solid ${current.color}`,
					borderRadius: 12,
					background: `${current.color}10`,
					padding: 20,
					marginBottom: 16,
					boxShadow: `0 0 24px -8px ${current.color}`,
				}}
			>
				<div
					style={{
						display: "flex",
						alignItems: "flex-start",
						gap: 14,
					}}
				>
					<div
						style={{
							width: 36,
							height: 36,
							borderRadius: "50%",
							border: `2px solid ${current.color}`,
							display: "flex",
							alignItems: "center",
							justifyContent: "center",
							fontFamily: mono,
							fontSize: 14,
							fontWeight: 700,
							color: current.color,
							flexShrink: 0,
							background: `${current.color}15`,
						}}
					>
						{current.number}
					</div>
					<div style={{ flex: 1 }}>
						<div
							style={{
								fontSize: 15,
								fontWeight: 700,
								color: current.color,
								marginBottom: 4,
								fontFamily: mono,
								transition: "color .3s ease",
							}}
						>
							{current.label}
						</div>
						<div style={{ fontSize: 13, color: c.muted, lineHeight: 1.5 }}>
							{current.detail}
						</div>
					</div>
				</div>
			</div>

			<div style={{ display: "flex", gap: 4, justifyContent: "center" }}>
				{predictions.map((p, i) => (
					<div
						key={p.number}
						style={{
							flex: 1,
							maxWidth: 32,
							height: 4,
							borderRadius: 2,
							background: i === prediction ? p.color : c.line,
							transition: "background .3s ease, box-shadow .3s ease",
							boxShadow: i === prediction ? `0 0 8px 1px ${p.color}` : "none",
						}}
					/>
				))}
			</div>

			<div
				style={{
					marginTop: 12,
					textAlign: "center",
					fontSize: 11,
					color: c.muted,
					fontFamily: mono,
				}}
			>
				Personal predictions · time will tell how many land
			</div>
		</Panel>
	);
}
