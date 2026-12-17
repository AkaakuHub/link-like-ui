import { useRef, useState, useEffect } from "react";
import { WinterTicket } from "./WinterTicket";
import areas from "./winter.json";
import { areaCell, areaSnap } from "../../../../src/theme/songFlow/areaScroll";

export function QuestAreas({ choose }: { choose: (id: number) => void }) {
	const [position, setPosition] = useState(0);
	const drag = useRef<{ y: number; start: number; scale: number } | null>(null);
	const cancel = useRef<() => void>(undefined);
	const moved = useRef(false);
	useEffect(() => () => cancel.current?.(), []);
	function snap(value: number) {
		cancel.current?.();
		cancel.current = areaSnap(position, Math.round(value), setPosition);
	}
	return (
		<>
			<div data-quest-title="" />
			<div data-quest-next="" />
			<div
				data-areas=""
				onWheel={(e) => snap(Math.round(position) + Math.sign(e.deltaY))}
				onPointerDown={(e) => {
					if (!e.isPrimary || e.button !== 0) return;
					cancel.current?.();
					moved.current = false;
					drag.current = {
						y: e.clientY,
						start: position,
						scale: e.currentTarget.getBoundingClientRect().height,
					};
				}}
				onPointerMove={(e) => {
					const input = drag.current;
					if (!input || !e.isPrimary) return;
					const delta = input.y - e.clientY;
					if (Math.abs(delta) < 4 && !moved.current) return;
					moved.current = true;
					e.currentTarget.setPointerCapture(e.pointerId);
					setPosition(input.start + delta / (input.scale * 0.146));
				}}
				onPointerUp={() => {
					if (moved.current) snap(position);
					drag.current = null;
				}}
				onPointerCancel={() => {
					drag.current = null;
					snap(position);
				}}
			>
				{Array.from({ length: 8 }, (_, slot) => {
					const index = Math.floor(position) - 2 + slot;
					const style = areaCell(index - position);
					if (!style) return null;
					const item =
						areas[((index % areas.length) + areas.length) % areas.length];
					if (!item) throw new Error("エリアがありません");
					return (
						<AreaCell key={index} cell={style}>
							<WinterTicket
								area={item.area}
								choose={(id) => {
									if (!moved.current) choose(id);
								}}
							/>
						</AreaCell>
					);
				})}
			</div>
		</>
	);
}

function AreaCell({
	cell,
	children,
}: {
	cell: NonNullable<ReturnType<typeof areaCell>>;
	children: React.ReactNode;
}) {
	const ref = useRef<HTMLDivElement>(null);
	const x = useRef(0);
	useEffect(() => {
		const target = cell.selected ? -46.5 : 0;
		let handle: number;
		function update() {
			x.current = Math.fround(x.current + (target - x.current) * 0.5);
			if (ref.current) ref.current.style.translate = x.current + "px";
			if (Math.abs(target - x.current) > 0.001)
				handle = requestAnimationFrame(update);
		}
		update();
		return () => cancelAnimationFrame(handle);
	}, [cell.selected]);
	return (
		<div
			data-area-cell=""
			ref={ref}
			style={{ top: cell.top, opacity: cell.opacity }}
		>
			{children}
		</div>
	);
}
