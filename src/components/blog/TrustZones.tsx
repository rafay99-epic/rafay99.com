import { useCycle } from "@hooks/useCycle";
import { useOnScreen } from "@hooks/useOnScreen";
import { useRef } from "react";
import { Panel } from "./shared/Panel";
import { c, mono } from "./shared/palette";

const zones = [
	{
		label: "Your browser",
		note: "compiles + renders",
		runs: true,
		accent: c.blue,
	},
	{
		label: "Convex server",
		note: "stores text · never runs",
		runs: false,
		accent: c.teal,
	},
	{
		label: "Reader's browser",
		note: "builds + hydrates",
		runs: true,
		accent: c.green,
	},
];

export default function TrustZones() {
	const ref = useRef<HTMLDivElement>(null);
	const onScreen = useOnScreen(ref);

	const [pos] = useCycle(3, 1400, { running: onScreen });

	return (
		<Panel ref={ref} title="Where the code runs">
			<div
				style={{
					display: "flex",
					alignItems: "center",
					gap: 8,
					overflowX: "auto",
					padding: 14,
					margin: -14,
				}}
			>
				{zones.map((z, i) => {
					const here = pos === i;
					return (
						<div
							key={z.label}
							style={{ display: "flex", flex: 1, alignItems: "center", gap: 8 }}
						>
							<div
								style={{
									flex: 1,
									border: `1px solid ${here ? z.accent : c.line}`,
									borderRadius: 12,
									background: c.panel,
									padding: "14px 12px",
									textAlign: "center",
									transition: "border-color .4s ease, box-shadow .4s ease",
									boxShadow: here ? `0 0 22px -7px ${z.accent}` : "none",
								}}
							>
								<div style={{ fontSize: 13, fontWeight: 600, color: c.text }}>
									{z.label}
								</div>
								<div
									style={{
										marginTop: 6,
										display: "inline-flex",
										alignItems: "center",
										gap: 5,
										fontFamily: mono,
										fontSize: 10.5,
										padding: "2px 8px",
										borderRadius: 999,
										border: `1px solid ${z.runs ? c.green : c.red}`,
										color: z.runs ? c.green : c.red,
									}}
								>
									{z.runs ? "▶ runs" : "✕ text only"}
								</div>
								<div style={{ marginTop: 8, fontSize: 11, color: c.muted }}>
									{z.note}
								</div>
								<div
									style={{
										margin: "10px auto 0",
										width: here ? 44 : 8,
										height: 8,
										borderRadius: 999,
										background: here ? z.accent : c.line,
										boxShadow: here ? `0 0 12px 1px ${z.accent}` : "none",
										transition:
											"width .5s cubic-bezier(.5,0,.4,1), background .5s cubic-bezier(.5,0,.4,1), box-shadow .5s cubic-bezier(.5,0,.4,1)",
									}}
								/>
							</div>
							{i < zones.length - 1 && (
								<div style={{ color: c.line, fontSize: 15 }}>→</div>
							)}
						</div>
					);
				})}
			</div>

			<div
				style={{
					marginTop: 16,
					fontSize: 12.5,
					color: c.muted,
					textAlign: "center",
				}}
			>
				The middle never executes your component — so there's no server sandbox
				to get wrong.
			</div>
		</Panel>
	);
}
