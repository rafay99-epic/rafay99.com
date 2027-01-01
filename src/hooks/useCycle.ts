import { useEffect, useState } from "react";

interface CycleOptions {
	running: boolean;
	/** Stay on the first frame when the reader prefers reduced motion. */
	honorReducedMotion?: boolean;
}

/** Steps an index through `0..length-1` every `ms` while `running` is true. */
export function useCycle(
	length: number,
	ms: number,
	{ running, honorReducedMotion = false }: CycleOptions,
) {
	const [index, setIndex] = useState(0);

	useEffect(() => {
		if (!running) return;
		if (
			honorReducedMotion &&
			matchMedia("(prefers-reduced-motion: reduce)").matches
		)
			return;
		const id = setInterval(() => setIndex((i) => (i + 1) % length), ms);
		return () => clearInterval(id);
	}, [length, ms, running, honorReducedMotion]);

	return [index, setIndex] as const;
}
