import { useLayoutEffect, useRef, useState, type PointerEvent } from "react";
import {
	cellStep,
	scrollMusic,
} from "../../../../src/theme/songFlow/musicScroll";
import type { Song } from "./songs";
export function useCarousel(
	tracks: Song[],
	song: Song,
	onSelect: (song: Song) => void,
) {
	const [offset, setOffset] = useState(() => tracks.indexOf(song));
	const position = useRef(offset);
	const stop = useRef<() => void>(undefined);
	const drag = useRef<{
		y: number;
		origin: number;
		last: number;
		speed: number;
		time: number;
	} | null>(null);
	const move = (value: number) => {
		position.current = value;
		setOffset(value);
	};
	useLayoutEffect(() => {
		move(tracks.indexOf(song));
		drag.current = null;
		return () => stop.current?.();
	}, [tracks, song]);
	const go = (target: number, snap = false) => {
		stop.current?.();
		const index = Math.round(target);
		stop.current = scrollMusic(position.current, index, snap, (value) => {
			move(value);
			if (value === index) {
				const chosen =
					tracks[((index % tracks.length) + tracks.length) % tracks.length];
				if (chosen) onSelect(chosen);
			}
		});
	};
	const down = (event: PointerEvent<HTMLButtonElement>) => {
		if (!event.isPrimary || event.button !== 0) return;
		stop.current?.();
		event.currentTarget.setPointerCapture(event.pointerId);
		drag.current = {
			origin: position.current,
			y: event.clientY,
			last: position.current,
			time: event.timeStamp,
			speed: 0,
		};
	};
	const slide = (event: PointerEvent<HTMLButtonElement>) => {
		const input = drag.current;
		if (!input || !event.currentTarget.hasPointerCapture(event.pointerId))
			return;
		const scale =
			event.currentTarget.parentElement?.getBoundingClientRect().height;
		if (!scale) return;
		const value =
			input.origin + ((input.y - event.clientY) * 2020) / (cellStep * scale);
		const elapsed = (event.timeStamp - input.time) / 1000;
		if (elapsed > 0) input.speed = (value - input.last) / elapsed;
		input.last = value;
		input.time = event.timeStamp;
		move(value);
	};
	const up = (event: PointerEvent<HTMLButtonElement>, index: number) => {
		const input = drag.current;
		drag.current = null;
		if (!input) return;
		if (Math.abs(event.clientY - input.y) < 4) {
			go(index);
			return;
		}
		const speed = event.timeStamp - input.time > 100 ? 0 : input.speed;
		if (Math.abs(speed) <= 0.5) {
			go(position.current, true);
			return;
		}
		const origin = position.current;
		const started = performance.now();
		let frame: number;
		function inertia(now: number) {
			const decay = 0.03 ** ((now - started) / 1000);
			move(origin + (speed * (decay - 1)) / Math.log(0.03));
			if (Math.abs(speed * decay) <= 0.5) go(position.current, true);
			else frame = requestAnimationFrame(inertia);
		}
		frame = requestAnimationFrame(inertia);
		stop.current = () => cancelAnimationFrame(frame);
	};
	return { offset, go, down, slide, up };
}
