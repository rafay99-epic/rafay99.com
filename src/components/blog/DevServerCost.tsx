import { useCycle } from "@hooks/useCycle";
import { useOnScreen } from "@hooks/useOnScreen";
import { useRef } from "react";
import { StatPanel } from "./shared/Panel";
import { c, mono } from "./shared/palette";

const SIDES = [
	{ name: "TanStack Start", start: 10, ram: 1.5, color: c.green },
	{ name: "Next.js v16.2", start: 70, ram: 8, color: c.red },
] as const;

const MAX_RAM = 8;

export default function DevServerCost() {
	const ref = useRef<HTMLDivElement>(null);
	const onScreen = useOnScreen(ref);
	const [active] = useCycle(SIDES.length, 2800, {
		running: onScreen,
		honorReducedMotion: true,
	});

	return (
		<StatPanel
			ref={ref}
			title="dev server · same codebase · same machine"
			note="M4 Max, idle"
		>
			<div style={{ display: "flex", gap: 16 }}>
				{SIDES.map((side, i) => {
					const on = i === active;
					const ramPct = (side.ram / MAX_RAM) * 100;
					return (
						<div
							key={side.name}
							style={{
								flex: 1,
								border: `1px solid ${on ? side.color : c.line}`,
								borderRadius: 10,
								padding: "16px 14px 14px",
								opacity: on ? 1 : 0.55,
								transition: "opacity .55s ease, border-color .55s ease",
							}}
						>
							<div
								style={{
									fontFamily: mono,
									fontSize: 11,
									color: on ? side.color : c.muted,
									marginBottom: 14,
									transition: "color .55s ease",
								}}
							>
								{side.name}
							</div>

							<div style={{ marginBottom: 12 }}>
								<div
									style={{
										fontFamily: mono,
										fontSize: 22,
										color: on ? c.text : c.muted,
										transition: "color .55s ease",
									}}
								>
									{side.start}s
								</div>
								<div
									style={{
										fontFamily: mono,
										fontSize: 10,
										color: c.muted,
										marginTop: 2,
									}}
								>
									cold start
								</div>
							</div>

							<div>
								<div
									style={{
										fontFamily: mono,
										fontSize: 22,
										color: on ? c.text : c.muted,
										transition: "color .55s ease",
									}}
								>
									{side.ram} GB
								</div>
								<div
									style={{
										fontFamily: mono,
										fontSize: 10,
										color: c.muted,
										marginTop: 2,
										marginBottom: 8,
									}}
								>
									RAM at rest
								</div>
								<div
									style={{
										height: 6,
										borderRadius: 3,
										background: c.line,
										overflow: "hidden",
									}}
								>
									<div
										style={{
											height: "100%",
											width: `${ramPct}%`,
											background: side.color,
											opacity: on ? 0.95 : 0.6,
											transition: "opacity .55s ease",
										}}
									/>
								</div>
							</div>
						</div>
					);
				})}
			</div>

			<div
				style={{
					marginTop: 18,
					paddingTop: 14,
					borderTop: `1px solid ${c.line}`,
					fontFamily: mono,
					fontSize: 11.5,
					lineHeight: 1.6,
					color: c.muted,
				}}
			>
				On a 16 GB machine, 8 GB for one dev server is not a stat. It is a
				lifestyle constraint. Next.js 16.3 claims up to 90% less dev memory.
			</div>
		</StatPanel>
	);
}
