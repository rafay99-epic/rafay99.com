import type { ReactNode, Ref } from "react";
import { c, mono, sans } from "./palette";

interface PanelProps {
	ref: Ref<HTMLDivElement>;
	title: ReactNode;
	/** Shown on the right of the title row, e.g. a mode toggle. */
	aside?: ReactNode;
	padding?: number;
	titleGap?: number;
	children: ReactNode;
}

/** Framed box with a small caps title, used by most blog diagrams. */
export function Panel({
	ref,
	title,
	aside,
	padding = 24,
	titleGap = 18,
	children,
}: PanelProps) {
	return (
		<div
			ref={ref}
			style={{
				background: c.bg,
				border: `1px solid ${c.line}`,
				borderRadius: 16,
				padding,
				fontFamily: sans,
				color: c.text,
			}}
		>
			<div
				style={{
					display: "flex",
					justifyContent: "space-between",
					alignItems: "center",
					marginBottom: titleGap,
				}}
			>
				<div
					style={{
						fontFamily: mono,
						fontSize: 11,
						letterSpacing: ".18em",
						textTransform: "uppercase",
						color: c.muted,
					}}
				>
					{title}
				</div>
				{aside}
			</div>
			{children}
		</div>
	);
}

interface StatPanelProps {
	ref: Ref<HTMLDivElement>;
	title: string;
	/** Short context for the numbers, shown on the right of the title. */
	note: string;
	children: ReactNode;
}

/** Tighter panel for the single-stat diagrams. */
export function StatPanel({ ref, title, note, children }: StatPanelProps) {
	return (
		<div
			ref={ref}
			style={{
				background: c.bg,
				border: `1px solid ${c.line}`,
				borderRadius: 14,
				padding: "26px 24px 20px",
				fontFamily: sans,
				color: c.text,
			}}
		>
			<div
				style={{
					display: "flex",
					justifyContent: "space-between",
					alignItems: "baseline",
					marginBottom: 24,
					fontFamily: mono,
					fontSize: 10,
					color: c.muted,
				}}
			>
				<span style={{ letterSpacing: ".2em", textTransform: "uppercase" }}>
					{title}
				</span>
				<span>{note}</span>
			</div>
			{children}
		</div>
	);
}

const MODES = ["before", "after"] as const;
export type Mode = (typeof MODES)[number];

interface ModeToggleProps {
	mode: Mode;
	onChange: (mode: Mode) => void;
}

/** Before/after switch for the diagrams that compare two states. */
export function ModeToggle({ mode, onChange }: ModeToggleProps) {
	return (
		<div style={{ display: "flex", gap: 8 }}>
			{MODES.map((m) => (
				<button
					type="button"
					key={m}
					onClick={() => onChange(m)}
					style={{
						fontSize: 11,
						fontFamily: mono,
						padding: "4px 10px",
						borderRadius: 6,
						cursor: "pointer",
						border: `1px solid ${mode === m ? c.blue : c.line}`,
						background: mode === m ? "rgba(122,162,247,.12)" : c.bg,
						color: mode === m ? c.blue : c.muted,
					}}
				>
					{m}
				</button>
			))}
		</div>
	);
}
