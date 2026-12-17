const interval = Math.fround(0.146);
const offset = Math.fround(0.27);

export function areaCell(distance: number) {
	const position = offset + distance * interval;
	if (position <= 1 / 30 || position >= 29 / 30) return null;
	const t = position < 0.5 ? position - 1 / 30 : position - 0.5;
	const opacity =
		position < 0.5
			? ((-9.839649 * t + 4.591836) * t + 2.142857) * t
			: (9.839652 * t - 9.183675) * t * t + 1;
	const anchor = 1.0667 - 1.1334 * position;
	const viewHeight = 1355.0999755859375 + 35.380001068115234;
	const contentHeight = viewHeight + 7.271755218505859;
	const top =
		41.3724365234375 -
		15.672607421875 -
		0.255 * 35.380001068115234 -
		0.23 * 7.271755218505859;
	const localY = (anchor - 0.5) * contentHeight;
	return {
		top: top + (1 - anchor) * contentHeight,
		opacity,
		selected: Math.abs(localY - 369.5) < 108,
	};
}

export function areaSnap(
	start: number,
	end: number,
	update: (value: number) => void,
) {
	let frame: number;
	const time = performance.now();
	const tick = (now: number) => {
		const t = Math.max(0, Math.min(1, (now - time) / 300));
		const weight = t < 0.5 ? 4 * t * t * t : 1 - 4 * (1 - t) ** 3;
		update(start + (end - start) * weight);
		if (t < 1) frame = requestAnimationFrame(tick);
	};
	frame = requestAnimationFrame(tick);
	return () => cancelAnimationFrame(frame);
}
