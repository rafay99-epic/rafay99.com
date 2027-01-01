import { useCycle } from "@hooks/useCycle";
import { useOnScreen } from "@hooks/useOnScreen";
import { useRef } from "react";
import { Panel } from "./shared/Panel";
import { c, mono } from "./shared/palette";

const stages = [
	{ key: "paste", label: "Paste TSX", note: "your source" },
	{ key: "sucrase", label: "Sucrase", note: "strip types, JSX → jsx()" },
	{ key: "fn", label: "new Function", note: "no closure access" },
	{ key: "export", label: "default export", note: "the component" },
	{ key: "render", label: "Live render", note: "in the preview" },
];

export default function CompileFlow() {
	const ref = useRef<HTMLDivElement>(null);
	const onScreen = useOnScreen(ref);

	const [active] = useCycle(stages.length, 1100, { running: onScreen });

	return (
		<Panel ref={ref} title="Compile pipeline · runs in your browser">
			<div
				style={{
					display: "flex",
					alignItems: "stretch",
					gap: 6,
					overflowX: "auto",
					padding: 14,
					margin: -14,
				}}
			>
				{stages.map((s, i) => {
					const on = i === active;
					const done = i < active;
					return (
						<div key={s.key} style={{ display: "flex", flex: 1, gap: 6 }}>
							<div
								style={{
									flex: 1,
									border: `1px solid ${on ? c.blue : c.line}`,
									borderRadius: 10,
									background: on ? "rgba(122,162,247,.1)" : c.panel,
									padding: "12px 10px",
									textAlign: "center",
									transition:
										"border-color .4s ease, background .4s ease, box-shadow .4s ease, opacity .4s ease",
									boxShadow: on ? `0 0 20px -6px ${c.blue}` : "none",
									opacity: done ? 0.55 : 1,
								}}
							>
								<div
									style={{
										width: 22,
										height: 22,
										margin: "0 auto 8px",
										borderRadius: "50%",
										border: `1.5px solid ${on || done ? c.teal : c.line}`,
										color: on || done ? c.teal : c.muted,
										display: "flex",
										alignItems: "center",
										justifyContent: "center",
										fontFamily: mono,
										fontSize: 11,
										fontWeight: 700,
										transition: "border-color .4s ease, color .4s ease",
									}}
								>
									{done ? "✓" : i + 1}
								</div>
								<div
									style={{
										fontSize: 12.5,
										fontWeight: 600,
										color: on ? c.text : c.muted,
										transition: "color .4s ease",
									}}
								>
									{s.label}
								</div>
								<div
									style={{
										marginTop: 3,
										fontSize: 10.5,
										color: c.muted,
										fontFamily: mono,
										minHeight: 26,
									}}
								>
									{s.note}
								</div>
							</div>
							{i < stages.length - 1 && (
								<div
									style={{
										alignSelf: "center",
										color: i < active ? c.teal : c.line,
										transition: "color .4s ease",
										fontSize: 14,
									}}
								>
									▸
								</div>
							)}
						</div>
					);
				})}
			</div>
		</Panel>
	);
}
