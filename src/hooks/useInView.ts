import { useEffect, useRef, useState } from "react";

/** Flips to true once, the first time the element scrolls into view. */
export function useInView<T extends HTMLElement>(threshold: number) {
	const ref = useRef<T>(null);
	const [inView, setInView] = useState(false);

	useEffect(() => {
		const node = ref.current;
		if (!node) return;
		const observer = new IntersectionObserver(
			(entries) => {
				if (!entries.some((entry) => entry.isIntersecting)) return;
				setInView(true);
				observer.disconnect();
			},
			{ threshold },
		);
		observer.observe(node);
		return () => observer.disconnect();
	}, [threshold]);

	return { ref, inView };
}
