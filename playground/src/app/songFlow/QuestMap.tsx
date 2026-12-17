import type { StageData } from "./liveSelection";
import { useLayoutEffect, useRef } from "react";
import areas from "./winter.json";
type Area = (typeof areas)[number];
export function QuestMap({
	area,
	choose,
	active,
}: {
	area: Area;
	choose: (id: number) => void;
	active: boolean;
}) {
	const view = useRef<HTMLDivElement>(null);
	useLayoutEffect(() => {
		const element = view.current;
		if (element)
			element.scrollTop = element.scrollHeight - element.clientHeight;
	}, []);
	return (
		<div data-map="" ref={view} inert={!active}>
			<div data-terrain="">
				{area.layers.map(({ image, ...style }) => (
					<img
						alt=""
						draggable={false}
						key={image + style.left + ":" + style.top}
						data-map-layer=""
						src={"/song-flow/map/" + image + ".png"}
						style={style}
					/>
				))}
				{area.paths.map(({ x, y }) => (
					<i data-way="" key={x + ":" + y} style={{ left: x, top: y }} />
				))}
				{area.stages.map((stage) => (
					<button
						type="button"
						data-node=""
						key={stage.id}
						aria-label={stage.name}
						onClick={() => choose(stage.id)}
						style={{ left: stage.x, top: stage.y }}
					>
						<small>Lv.</small>
						{stage.level}
						<span>{stage.name}</span>
					</button>
				))}
			</div>
		</div>
	);
}
export function Hall({ stage }: { stage: StageData }) {
	return (
		<div
			data-hall=""
			style={{
				backgroundImage: `url("/song-flow/live_stage_image_${stage.venue}.png")`,
			}}
		>
			<span>
				{stage.name}　{stage.hall}
			</span>
			{stage.score !== null && (
				<span>{stage.score.toLocaleString("ja-JP")} LOVE</span>
			)}
		</div>
	);
}
