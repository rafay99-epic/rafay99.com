const tint = (token: string, percent: number) =>
	`color-mix(in srgb, var(--color-${token}) ${percent}%, transparent)`;

export const STYLES = {
	buttonContainer:
		"absolute top-1 right-1.5 flex items-center gap-2 z-10 touch-manipulation",
	languageLabel: "text-xs font-medium px-2 py-1 rounded select-none",
	copyButton:
		"flex items-center justify-center w-8 h-8 rounded-md transition-colors duration-200 touch-manipulation text-text-soft hover:text-text-primary hover:bg-bg-secondary focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
	mobileButton: "w-10 h-10",
	language: {
		color: "var(--color-text-muted)",
		background: tint("bg-secondary", 50),
	},
};

const toastStyle = (token: "accent" | "error") => ({
	style: {
		background: tint("bg-secondary", 80),
		color: `var(--color-${token})`,
		border: `1px solid ${tint(token, 30)}`,
		borderRadius: "0.75rem",
		padding: "0.75rem 1rem",
		boxShadow: `0 4px 12px ${tint(token, 10)}`,
		backdropFilter: "blur(10px)",
	},
	iconTheme: {
		primary: `var(--color-${token})`,
		secondary: "var(--color-bg-primary)",
	},
});

export const TOAST_STYLES = {
	success: toastStyle("accent"),
	error: toastStyle("error"),
};
