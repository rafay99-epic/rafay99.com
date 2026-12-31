import { useEffect } from "react";

/** Adds a `<style>` to the head once per id, however many instances mount. */
export function useStyleSheet(id: string, css: string) {
	useEffect(() => {
		if (document.getElementById(id)) return;
		const el = document.createElement("style");
		el.id = id;
		el.textContent = css;
		document.head.appendChild(el);
	}, [id, css]);
}
