import { useCycle } from "@hooks/useCycle";
import { useOnScreen } from "@hooks/useOnScreen";
import { useRef } from "react";
import { StatPanel } from "./shared/Panel";
import { c, mono } from "./shared/palette";

const STEPS = [
	{ t: "12:00", rate: 0.1, label: "baseline · accepted as debt for later" },
	{ t: "13:00", rate: 0.5, label: "dashboard rollout at 5%, complaints start" },
	{ t: "13:20", rate: 20, label: "flag set to 20% before lunch" },
	{ t: "13:31", rate: 50, label: "every alert firing · rollback pushed" },
	{ t: "13:42", rate: 0.1, label: "recovered · 11 minutes end to end" },
] as const;

const MAX_RATE = 50;

export default function IncidentSpike() {
	const ref = useRef<HTMLDivElement>(null);
	const onScreen = useOnScreen(ref);
	const [active] = useCycle(STEPS.length, 2200, {
		running: onScreen,
		honorReducedMotion: true,
	});
	const current = STEPS[active] ?? STEPS[0];

	return (
		<StatPanel
			ref={ref}
			title="error rate · the friday"
			note="incident: 11 min"
		>
			<div
				style={{
					display: "flex",
					alignItems: "flex-end",
					gap: 10,
					height: 120,
					marginBottom: 18,
				}}
			>
				{STEPS.map((step, i) => {
					const on = i === active;
					const hot = step.rate >= 20;
					const h = Math.max(4, (step.rate / MAX_RATE) * 100);
					return (
						<div
							key={step.t}
							style={{
								flex: 1,
								display: "flex",
								flexDirection: "column",
								justifyContent: "flex-end",
								height: "100%",
								gap: 6,
							}}
						>
							<span
								style={{
									fontFamily: mono,
									fontSize: 10,
									textAlign: "center",
									color: on ? (hot ? c.red : c.text) : c.muted,
									transition: "color .4s ease",
								}}
							>
								{step.rate}%
							</span>
							<div
								style={{
									height: `${h}%`,
									borderRadius: 4,
									background: hot ? c.red : c.line,
									opacity: on ? 1 : 0.55,
									transition: "opacity .45s ease, background .45s ease",
								}}
							/>
							<span
								style={{
									fontFamily: mono,
									fontSize: 9,
									textAlign: "center",
									color: on ? c.text : c.muted,
									transition: "color .4s ease",
								}}
							>
								{step.t}
							</span>
						</div>
					);
				})}
			</div>

			<div
				style={{
					borderTop: `1px solid ${c.line}`,
					paddingLeft: 12,
					borderLeft: `2px solid ${current.rate >= 20 ? c.red : c.yellow}`,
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
						animation: "is-fade .5s ease both",
					}}
				>
					<strong
						style={{
							color: current.rate >= 20 ? c.red : c.yellow,
							fontFamily: mono,
						}}
					>
						{current.t}
					</strong>{" "}
					— {current.label}
				</p>
			</div>

			<style>{`
        @keyframes is-fade {
          from { opacity: 0; transform: translateY(3px); }
          to   { opacity: 1; transform: none; }
        }
        @media (prefers-reduced-motion: reduce) {
          [style*="is-fade"] { animation: none !important; }
        }
      `}</style>
		</StatPanel>
	);
}
