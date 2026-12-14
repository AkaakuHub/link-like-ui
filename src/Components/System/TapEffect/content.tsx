import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import { TapEffectLayer, TapEffectRing, TapEffectRoot } from "./structure";

interface TapEffectItem {
	id: number;
	kind: "initial" | "trail";
	x: number;
	y: number;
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
		let pointer: number | null = null;
		let nextTrail = 0;
		function emit(event: PointerEvent, kind: TapEffectItem["kind"]) {
			const item = {
				id: nextId.current++,
				kind,
				x: event.clientX,
				y: event.clientY,
			};
			setEffects((current) => [...current, item]);
		}

		function down(event: PointerEvent) {
			if (!event.isPrimary || event.button !== 0) return;
			pointer = event.pointerId;
			nextTrail = 0;
			emit(event, "initial");
		}

		function move(event: PointerEvent) {
			if (
				event.pointerId !== pointer ||
				!(event.buttons & 1) ||
				event.timeStamp < nextTrail
			)
				return;
			nextTrail = event.timeStamp + intervalMs;
			emit(event, "trail");
		}

		function release(event: PointerEvent) {
			if (event.pointerId === pointer) pointer = null;
		}

		const controller = new AbortController();
		const options = { capture: true, passive: true, signal: controller.signal };
		window.addEventListener("pointerdown", down, options);
		window.addEventListener("pointermove", move, options);
		window.addEventListener("pointerup", release, options);
		window.addEventListener("pointercancel", release, options);
		return () => controller.abort();
	}, [intervalMs]);

	return (
		<TapEffectLayer aria-hidden="true">
			{effects.map(({ id, x, y, kind }) => (
				<TapEffectRing
					key={id}
					className={kind === "initial" ? "ll-tap-burst" : "ll-tap-trail"}
					size={kind === "initial" ? size * 2 : size}
					style={{
						left: x,
						top: y,
						translate: "-50% -50%",
						animationDuration: `${kind === "initial" ? durationMs : durationMs * 4}ms`,
					}}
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
	intervalMs = 20,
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
