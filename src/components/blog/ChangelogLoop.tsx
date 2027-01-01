import { useCycle } from "@hooks/useCycle";
import { useOnScreen } from "@hooks/useOnScreen";
import { useEffect, useRef, useState } from "react";
import { type Mode, ModeToggle, Panel } from "./shared/Panel";
import { c, mono } from "./shared/palette";

export default function ChangelogLoop() {
	const ref = useRef<HTMLDivElement>(null);
	const onScreen = useOnScreen(ref);
	const [mode, setMode] = useState<Mode>("before");
	const [tick, setTick] = useCycle(5, 1400, { running: onScreen });

	useEffect(() => {
		if (!onScreen) return;
		const id = setInterval(() => {
			setMode((m) => (m === "before" ? "after" : "before"));
			setTick(0);
		}, 6000);
		return () => clearInterval(id);
	}, [onScreen, setTick]);

	const isBefore = mode === "before";
	const regens = isBefore ? tick + 1 : 0;

	return (
		<Panel
			ref={ref}
			title="The changelog tax · revalidate = 60 vs build time"
			aside={
				<ModeToggle
					mode={mode}
					onChange={(m) => {
						setMode(m);
						setTick(0);
					}}
				/>
			}
		>
			<div
				style={{
					display: "flex",
					gap: 16,
					alignItems: "stretch",
					minHeight: 170,
				}}
			>
				<div
					style={{
						flex: 1,
						background: c.panel,
						border: `1px solid ${c.line}`,
						borderRadius: 10,
						padding: 14,
						display: "flex",
						flexDirection: "column",
						gap: 6,
					}}
				>
					<div
						style={{
							fontSize: 10,
							fontFamily: mono,
							color: c.muted,
						}}
					>
						{isBefore
							? "convex/features/community/changelog"
							: "content/CHANGELOG.md"}
					</div>
					{[78, 92, 64].map((w, i) => (
						<div
							key={w}
							style={{
								height: 8,
								width: `${w}%`,
								borderRadius: 4,
								background: i === 0 ? (isBefore ? c.blue : c.green) : c.line,
								opacity: isBefore ? 1 : 0.9,
								transition: "background .4s ease",
							}}
						/>
					))}
					<div style={{ marginTop: "auto", fontSize: 10.5, color: c.muted }}>
						{isBefore
							? "79 entries in a database table"
							: "79 entries in one markdown file"}
					</div>
				</div>

				<div
					style={{
						flex: 1,
						background: c.panel,
						border: `1px solid ${regens > 0 && isBefore ? c.red : c.green}`,
						borderRadius: 10,
						padding: 14,
						display: "flex",
						flexDirection: "column",
						transition: "border-color .4s ease",
					}}
				>
					<div
						style={{
							fontSize: 10,
							fontFamily: mono,
							color: c.muted,
							marginBottom: 8,
						}}
					>
						{isBefore ? "/changelog · ISR" : "/changelog · ○ static"}
					</div>

					<div
						style={{
							display: "flex",
							gap: 4,
							flexWrap: "wrap",
							minHeight: 44,
							alignContent: "flex-start",
						}}
					>
						{Array.from({ length: 15 }).map((_, i) => (
							<div
								// biome-ignore lint/suspicious/noArrayIndexKey: decorative fixed grid, cells never reorder
								key={i}
								style={{
									width: 12,
									height: 12,
									borderRadius: 3,
									background: isBefore && i < regens * 3 ? c.red : c.line,
									opacity: isBefore && i < regens * 3 ? 0.85 : 1,
									transition: "background .35s ease, opacity .35s ease",
								}}
							/>
						))}
					</div>

					<div
						style={{
							marginTop: "auto",
							fontSize: 20,
							fontWeight: 900,
							fontFamily: mono,
							color: isBefore ? c.red : c.green,
							transition: "color .4s ease",
						}}
					>
						{isBefore ? `${regens * 288}/day` : "0/day"}
					</div>
					<div style={{ fontSize: 10.5, color: c.muted }}>
						{isBefore
							? "ISR writes · page regenerates every 60s, forever"
							: "rendered once at build · visitors hit pure CDN"}
					</div>
				</div>
			</div>

			<div
				style={{
					marginTop: 12,
					textAlign: "center",
					fontSize: 11.5,
					color: c.muted,
				}}
			>
				changelog changes ~4x/month · it regenerated 1,440x/day
			</div>
		</Panel>
	);
}
