import { useCycle } from "@hooks/useCycle";
import { useOnScreen } from "@hooks/useOnScreen";
import { useEffect, useRef, useState } from "react";
import { type Mode, ModeToggle, Panel } from "./shared/Panel";
import { c, mono } from "./shared/palette";

type Node = {
	label: string;
	sub?: string;
	hot?: boolean;
};

const beforeNodes: Node[] = [
	{ label: "browser", sub: "GET /p/a1b2c3" },
	{ label: "middleware", sub: "Clerk · cookie parse + JWT verify", hot: true },
	{ label: "function", sub: "route handler · dynamic", hot: true },
	{ label: "ListObjectsV2", sub: "resolve title from key", hot: true },
	{ label: "GetObject", sub: "900 KB buffered to string", hot: true },
	{ label: "re-encode", sub: "decode + two copies of CPU", hot: true },
];

const afterNodes: Node[] = [
	{ label: "browser", sub: "GET /p/a1b2c3" },
	{ label: "edge cache", sub: "s-maxage=60 · SWR=86400" },
	{ label: "function", sub: "only on cache miss" },
	{ label: "GetObject", sub: "streamed, never buffered" },
];

export default function RequestPath() {
	const ref = useRef<HTMLDivElement>(null);
	const onScreen = useOnScreen(ref);
	const [mode, setMode] = useState<Mode>("before");

	const nodes = mode === "before" ? beforeNodes : afterNodes;

	const [active, setActive] = useCycle(
		nodes.length,
		mode === "before" ? 700 : 900,
		{ running: onScreen },
	);

	useEffect(() => {
		if (!onScreen) return;
		const id = setInterval(() => {
			setMode((m) => (m === "before" ? "after" : "before"));
			setActive(0);
		}, 6500);
		return () => clearInterval(id);
	}, [onScreen, setActive]);

	const billed = nodes[active]?.hot ? 1 : 0;

	return (
		<Panel
			ref={ref}
			title="One view of /p/<id>"
			aside={
				<ModeToggle
					mode={mode}
					onChange={(m) => {
						if (m === mode) return;
						setMode(m);
						setActive(0);
					}}
				/>
			}
		>
			<div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
				{nodes.map((n, i) => (
					<div
						key={n.label}
						style={{ display: "flex", alignItems: "center", gap: 10 }}
					>
						<div
							style={{
								display: "flex",
								flexDirection: "column",
								alignItems: "center",
							}}
						>
							<div
								style={{
									width: 10,
									height: 10,
									borderRadius: "50%",
									background:
										i === active
											? n.hot
												? c.red
												: i === 0
													? c.blue
													: c.green
											: c.line,
									boxShadow:
										i === active
											? `0 0 12px -2px ${n.hot ? c.red : c.green}`
											: "none",
								}}
							/>
						</div>
						<div
							style={{
								flex: 1,
								display: "flex",
								justifyContent: "space-between",
								alignItems: "baseline",
								padding: "8px 12px",
								borderRadius: 8,
								background: c.panel,
								border: `1px solid ${i === active ? (n.hot ? c.red : c.green) : c.line}`,
								opacity: i === active ? 1 : i < active ? 0.75 : 0.4,
								transition: "border-color .3s ease, opacity .3s ease",
							}}
						>
							<span
								style={{
									fontFamily: mono,
									fontSize: 12.5,
									fontWeight: i === active ? 700 : 400,
								}}
							>
								{n.label}
							</span>
							<span style={{ fontSize: 10.5, color: c.muted }}>{n.sub}</span>
						</div>
					</div>
				))}
			</div>

			<div
				style={{
					marginTop: 14,
					display: "flex",
					justifyContent: "space-between",
					fontSize: 11.5,
					color: c.muted,
				}}
			>
				<span>
					{mode === "before"
						? "every refresh and every Slack unfurl replays all six steps"
						: "edge absorbs the repeats · origin sees ~1 hit per page per minute"}
				</span>
				<span
					style={{
						fontFamily: mono,
						color: mode === "before" && billed ? c.red : c.green,
					}}
				>
					{mode === "before" ? "billed at every step" : "mostly free"}
				</span>
			</div>
		</Panel>
	);
}
