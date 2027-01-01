import { useCycle } from "@hooks/useCycle";
import { useOnScreen } from "@hooks/useOnScreen";
import { type ReactNode, useRef } from "react";
import { Panel } from "./shared/Panel";
import { c, mono } from "./shared/palette";

/** One code line that collapses when hidden. */
const line = (content: ReactNode, visible: boolean, color: string) => (
	<div
		style={{
			fontFamily: mono,
			fontSize: 12.5,
			color,
			lineHeight: 1.9,
			maxHeight: visible ? 30 : 0,
			opacity: visible ? 1 : 0,
			overflow: "hidden",
			transition: "max-height .5s ease, opacity .5s ease",
			whiteSpace: "nowrap",
		}}
	>
		{content}
	</div>
);

export default function PublishTransform() {
	const ref = useRef<HTMLDivElement>(null);
	const onScreen = useOnScreen(ref);
	const [step] = useCycle(2, 2200, { running: onScreen });
	const shipped = step === 1;

	return (
		<Panel
			ref={ref}
			title="Publish transform"
			titleGap={16}
			aside={
				<span
					style={{
						fontFamily: mono,
						fontSize: 11,
						padding: "3px 10px",
						borderRadius: 999,
						border: `1px solid ${shipped ? c.green : c.purple}`,
						color: shipped ? c.green : c.purple,
						transition: "border-color .4s ease, color .4s ease",
					}}
				>
					{shipped ? "what ships →" : "what you wrote"}
				</span>
			}
		>
			<div
				style={{
					border: `1px solid ${c.line}`,
					borderRadius: 10,
					background: c.sunken,
					padding: "14px 16px",
				}}
			>
				<div
					style={{
						fontSize: 10.5,
						color: c.muted,
						marginBottom: 8,
						fontFamily: mono,
					}}
				>
					content/blog/post.mdx
				</div>
				{line(
					<span>
						<span style={{ color: c.purple }}>import</span> Pulse{" "}
						<span style={{ color: c.purple }}>from</span>{" "}
						<span style={{ color: c.green }}>
							"../../components/blog/Pulse"
						</span>
						;
					</span>,
					shipped,
					c.text,
				)}
				{line(<span style={{ color: c.muted }}>&nbsp;</span>, shipped, c.muted)}
				<div
					style={{
						fontFamily: mono,
						fontSize: 12.5,
						lineHeight: 1.9,
						color: c.muted,
					}}
				>
					# How the harness works
				</div>
				<div
					style={{
						fontFamily: mono,
						fontSize: 12.5,
						lineHeight: 1.9,
						color: c.text,
					}}
				>
					{"<Pulse"}
					<span
						style={{
							color: c.blue,
							maxWidth: shipped ? 120 : 0,
							opacity: shipped ? 1 : 0,
							display: "inline-block",
							overflow: "hidden",
							verticalAlign: "bottom",
							transition: "max-width .5s ease, opacity .5s ease",
							whiteSpace: "nowrap",
						}}
					>
						{" client:visible"}
					</span>
					{" />"}
				</div>
			</div>

			<div
				style={{
					marginTop: 10,
					border: `1px solid ${shipped ? c.green : c.line}`,
					borderRadius: 10,
					background: c.sunken,
					padding: "12px 16px",
					opacity: shipped ? 1 : 0.4,
					transform: `translateY(${shipped ? 0 : 6}px)`,
					transition:
						"border-color .5s ease, opacity .5s ease, transform .5s ease",
				}}
			>
				<div style={{ fontSize: 10.5, color: c.muted, fontFamily: mono }}>
					src/components/blog/Pulse.tsx
				</div>
				<div
					style={{
						fontFamily: mono,
						fontSize: 11.5,
						color: c.yellow,
						marginTop: 4,
					}}
				>
					{"/* wryte:managed */"} · committed alongside
				</div>
			</div>
		</Panel>
	);
}
