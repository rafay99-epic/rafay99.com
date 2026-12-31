import { useCycle } from "@hooks/useCycle";
import { useOnScreen } from "@hooks/useOnScreen";
import { useRef } from "react";
import { Panel } from "./shared/Panel";
import { c, mono } from "./shared/palette";

export default function GuardrailAsymmetry() {
	const ref = useRef<HTMLDivElement>(null);
	const onScreen = useOnScreen(ref);

	const [side] = useCycle(3, 2000, { running: onScreen });

	const attacker = {
		label: "Attacker agent",
		barrier: "No guardrails",
		canDo: "Exploit payloads, C2, attack commands",
		barrierColor: c.green,
		active: side === 0,
	};

	const defender = {
		label: "Defender (hosted model)",
		barrier: "Guardrails BLOCK forensic analysis",
		canDo: "Cannot submit real attack artifacts",
		barrierColor: c.red,
		active: side === 1,
	};

	const solution = {
		label: "Defender (open-weight, self-hosted)",
		barrier: "No guardrail lockout",
		canDo: "Full forensic analysis on own infra",
		barrierColor: c.green,
		active: side === 2,
	};

	const current = side === 0 ? attacker : side === 1 ? defender : solution;

	return (
		<Panel ref={ref} title="The asymmetry problem">
			<div style={{ display: "flex", gap: 10 }}>
				<div
					style={{ flex: 1, display: "flex", flexDirection: "column", gap: 8 }}
				>
					<div
						style={{
							textAlign: "center",
							fontSize: 12,
							fontWeight: 700,
							color: current.label.includes("Defender") ? c.text : c.muted,
							fontFamily: mono,
							opacity: current.label.includes("Defender") ? 1 : 0.5,
							transition: "color .4s ease, opacity .4s ease",
						}}
					>
						Defender
					</div>
					<div
						style={{
							flex: 1,
							border: `1px solid ${current.label.includes("Defender") ? current.barrierColor : c.line}`,
							borderRadius: 10,
							background: current.label.includes("Defender")
								? `${current.barrierColor}10`
								: c.panel,
							padding: "12px 10px",
							textAlign: "center",
							boxShadow: current.label.includes("Defender")
								? `0 0 20px -6px ${current.barrierColor}`
								: "none",
						}}
					>
						<div
							style={{
								fontSize: 12,
								fontWeight: 600,
								color: current.label.includes("Defender") ? c.text : c.muted,
								marginBottom: 6,
								transition: "color .3s ease",
							}}
						>
							{side === 1 ? "Hosted LLM API" : "Self-hosted GLM 5.2"}
						</div>
						<div
							style={{
								padding: "4px 8px",
								borderRadius: 4,
								fontSize: 10,
								fontFamily: mono,
								background: `${current.barrierColor}20`,
								color: current.barrierColor,
								border: `1px solid ${current.barrierColor}40`,
							}}
						>
							{side === 1
								? "BLOCKED by safety classifiers"
								: "Unrestricted access"}
						</div>
						<div
							style={{
								marginTop: 10,
								fontSize: 11,
								color: c.muted,
								fontFamily: mono,
							}}
						>
							{current.canDo}
						</div>
					</div>
				</div>

				<div
					style={{ flex: 1, display: "flex", flexDirection: "column", gap: 8 }}
				>
					<div
						style={{
							textAlign: "center",
							fontSize: 12,
							fontWeight: 700,
							color: side === 0 ? c.text : c.muted,
							fontFamily: mono,
							opacity: side === 0 ? 1 : 0.5,
							transition: "color .4s ease, opacity .4s ease",
						}}
					>
						Attacker
					</div>
					<div
						style={{
							flex: 1,
							border: `1px solid ${side === 0 ? c.green : c.line}`,
							borderRadius: 10,
							background: side === 0 ? `${c.green}10` : c.panel,
							padding: "12px 10px",
							textAlign: "center",
							transition:
								"border-color .4s ease, background .4s ease, box-shadow .4s ease",
							boxShadow: side === 0 ? `0 0 20px -6px ${c.green}` : "none",
						}}
					>
						<div
							style={{
								fontSize: 12,
								fontWeight: 600,
								color: side === 0 ? c.text : c.muted,
								marginBottom: 6,
								transition: "color .3s ease",
							}}
						>
							{side === 0
								? "Open-weight / jailbroken model"
								: "Attacker (uncensored)"}
						</div>
						<div
							style={{
								padding: "4px 8px",
								borderRadius: 4,
								fontSize: 10,
								fontFamily: mono,
								background: `${c.green}20`,
								color: c.green,
								border: `1px solid ${c.green}40`,
							}}
						>
							No restrictions
						</div>
						<div
							style={{
								marginTop: 10,
								fontSize: 11,
								color: c.muted,
								fontFamily: mono,
							}}
						>
							Free to run any payload
						</div>
					</div>
				</div>
			</div>

			<div
				style={{
					textAlign: "center",
					margin: "14px 0 0",
					fontSize: 12,
					color: c.muted,
					padding: "8px 12px",
					borderRadius: 8,
					background: c.panel,
					border: `1px solid ${c.line}`,
				}}
			>
				<span style={{ color: c.red, fontWeight: 600 }}>The gap: </span>
				Safety guardrails block defenders from analyzing attacks, while
				attackers face no such limits.
			</div>
		</Panel>
	);
}
