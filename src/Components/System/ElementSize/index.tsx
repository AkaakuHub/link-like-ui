type Draw = () => void;
const listeners = new WeakMap<Element, Set<Draw>>();
let observer: ResizeObserver | undefined;

function onResize(entries: ResizeObserverEntry[]) {
	const pending = new Set<Draw>();
	for (const { target } of entries) {
		const draws = listeners.get(target);
		if (draws) for (const draw of draws) pending.add(draw);
	}
	for (const draw of pending) {
		try {
			draw();
		} catch (error) {
			reportError(error);
		}
	}
}

export function observeElementSize(
	target: Element,
	draw: Draw,
	...sources: (Element | null | undefined)[]
) {
	observer ??= new ResizeObserver(onResize);
	const shared = observer;
	const elements = [target, ...sources];
	for (const node of elements) {
		if (!node) continue;
		let draws = listeners.get(node);
		if (!draws) {
			draws = new Set();
			listeners.set(node, draws);
			shared.observe(node);
		}
		draws.add(draw);
	}
	return () => {
		for (const node of elements) {
			if (!node) continue;
			const draws = listeners.get(node);
			if (!draws?.delete(draw) || draws.size) continue;
			listeners.delete(node);
			shared.unobserve(node);
		}
	};
}
