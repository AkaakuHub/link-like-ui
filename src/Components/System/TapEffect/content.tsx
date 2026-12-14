import type { ComponentPropsWithoutRef, CSSProperties, ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import { TapEffectLayer, TapEffectRing, TapEffectRoot } from "./structure";

interface TapEffectItem {
	id: number;
	kind: "initial" | "trail";
	x: number;
	y: number;
	dx: number;
	dy: number;
	travelMs: number;
	driftX: number;
}

export interface TapEffectProps
	extends Omit<ComponentPropsWithoutRef<typeof TapEffectRoot>, "children"> {
	children: ReactNode;
	disabled?: boolean;
	durationMs?: number;
	intervalMs?: number;
	size?: number;
}

function PointerEffects({
	durationMs,
	intervalMs,
	size,
}: Required<Pick<TapEffectProps, "durationMs" | "intervalMs" | "size">>) {
	const [effects, setEffects] = useState<TapEffectItem[]>([]);
	const nextId = useRef(0);

	useEffect(() => {
		let last: PointerEvent | null = null;
		let pending: PointerEvent | null = null;
		let frame = 0;

		function emit(event: PointerEvent) {
			const previous = last ?? event;
			const dx = event.clientX - previous.clientX;
			const dy = event.clientY - previous.clientY;
			const distance = Math.hypot(dx, dy);
			const item: TapEffectItem = {
				id: nextId.current++,
				kind: last ? "trail" : "initial",
				x: event.clientX,
				y: event.clientY,
				dx: -dx,
				dy: -dy,
				driftX: distance ? (dx / distance) * 0.2 : 0,
				travelMs: Math.min(32, event.timeStamp - previous.timeStamp),
			};
			last = event;
			setEffects((current) => [...current.slice(-99), item]);
		}

		function down(event: PointerEvent) {
			if (!event.isPrimary || event.button !== 0) return;
			last = null;
			pending = null;
			emit(event);
		}

		function flush() {
			frame = 0;
			if (
				pending &&
				last &&
				(pending.clientX !== last.clientX || pending.clientY !== last.clientY)
			)
				emit(pending);
			pending = null;
		}

		function move(event: PointerEvent) {
			if (
				!last ||
				event.pointerId !== last.pointerId ||
				!(event.buttons & 1) ||
				event.timeStamp - last.timeStamp < intervalMs
			)
				return;
			pending = event;
			if (!frame) frame = requestAnimationFrame(flush);
		}

		function release(event: PointerEvent) {
			if (event.pointerId !== last?.pointerId) return;
			cancelAnimationFrame(frame);
			flush();
			last = null;
		}

		const controller = new AbortController();
		const options = { capture: true, passive: true, signal: controller.signal };
		window.addEventListener("pointerdown", down, options);
		window.addEventListener("pointermove", move, options);
		window.addEventListener("pointerup", release, options);
		window.addEventListener("pointercancel", release, options);
		return () => {
			controller.abort();
			cancelAnimationFrame(frame);
		};
	}, [intervalMs]);

	return (
		<TapEffectLayer aria-hidden="true" className="mix-blend-plus-lighter">
			{effects.map(({ id, x, y, kind, dx, dy, travelMs, driftX }) => (
				<TapEffectRing
					key={id}
					className={kind === "initial" ? "ll-tap-burst" : "ll-tap-trail"}
					size={kind === "initial" ? size * 2 : size}
					style={
						{
							left: x,
							top: y,
							translate: "-50% -50%",
							"--ll-drift-x": `${driftX * size}px`,
							"--ll-travel-from": `translate(${dx}px,${dy}px)`,
							animationDuration:
								kind === "initial"
									? `${durationMs}ms`
									: `${durationMs * 4}ms, ${durationMs * 4}ms, ${travelMs}ms`,
						} as CSSProperties
					}
					onAnimationEnd={(event) => {
						if (
							event.animationName === "ll-tap-grow" ||
							event.animationName === "ll-tap-shrink"
						) {
							setEffects((current) =>
								current.filter((effect) => effect.id !== id),
							);
						}
					}}
				/>
			))}
		</TapEffectLayer>
	);
}

export function TapEffect({
	children,
	disabled,
	durationMs = 250,
	intervalMs = 0,
	size = 50,
	...props
}: TapEffectProps) {
	return (
		<TapEffectRoot {...props}>
			{!disabled && (
				<PointerEffects
					durationMs={durationMs}
					intervalMs={intervalMs}
					size={size}
				/>
			)}
			{children}
		</TapEffectRoot>
	);
}
