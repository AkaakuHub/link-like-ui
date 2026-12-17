import { cellCurve } from "./cellCurve";

const f = Math.fround;
const interval = f(0.09);
export const cellStep = 2020 * interval;
export function musicCellTransform(distance: number) {
	const position = f(0.5 + f(f(distance) * interval));
	if (position < 0 || position > 1) return null;
	let key: (typeof cellCurve)[number] = cellCurve[0];
	for (const item of cellCurve) {
		if (f(item[0]) > position) break;
		key = item;
	}
	const t = f(position - f(key[0]));
	const sample = ([a, b, c, d]: readonly [number, number, number, number]) =>
		f(f(f(f(f(f(f(a) * t) + f(b)) * t) + f(c)) * t) + f(d));
	return {
		translate: `${sample(key[1]) - 460}px ${-sample(key[2]) - 105}px`,
		transform: `scale(${sample(key[3])})`,
	};
}
export function outBounce(t: number) {
	if (t < 1 / 2.75) return 7.5625 * t * t;
	if (t < 2 / 2.75) return 7.5625 * (t - 1.5 / 2.75) ** 2 + 0.75;
	if (t < 2.5 / 2.75) return 7.5625 * (t - 2.25 / 2.75) ** 2 + 0.9375;
	return 7.5625 * (t - 2.625 / 2.75) ** 2 + 0.984375;
}

export function scrollMusic(
	from: number,
	to: number,
	snap: boolean,
	update: (position: number) => void,
) {
	const start = performance.now();
	const duration = snap ? 400 : 350;
	let frame: number;
	const advance = (now: number) => {
		const t = Math.max(0, Math.min(1, (now - start) / duration));
		const eased = snap ? outBounce(t) : 1 - (1 - t) ** 3;
		update(t === 1 ? to : from + (to - from) * eased);
		if (t < 1) frame = requestAnimationFrame(advance);
	};
	frame = requestAnimationFrame(advance);
	return () => cancelAnimationFrame(frame);
}
