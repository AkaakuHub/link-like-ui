import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import type { Mode } from "./modes";

type Screen = Mode["id"] | "top";
const backgrounds = {
	top: 1,
	quest: 2,
	daily: 3,
	grade: 5,
	dream: 4,
	learning: 1,
	grandPrix: 1,
};
const image = (id: number) =>
	`url("/song-flow/top_background_${String(id).padStart(9, "0")}.png")`;
type Scene = { id: Screen; content: ReactNode };
function ScenePanel({ scene, inactive }: { scene: Scene; inactive: boolean }) {
	return (
		<div data-surface={scene.id} inert={inactive}>
			<div
				data-stage-bg=""
				style={{ backgroundImage: image(backgrounds[scene.id]) }}
			/>
			{scene.content}
		</div>
	);
}
export function StageTransition({
	mode,
	children,
}: {
	mode: Mode["id"] | undefined;
	children: ReactNode;
}) {
	const id = mode ?? "top";
	const scene: Scene = { id, content: children };
	const camera = useRef<HTMLDivElement>(null);
	const current = useRef<Scene>(scene);
	const [outgoing, setOutgoing] = useState<Scene>();
	const previous = useRef<Scene | undefined>(undefined);
	useLayoutEffect(() => {
		if (current.current.id !== id) previous.current = current.current;
		current.current = { id, content: children };
	}, [id, children]);
	useLayoutEffect(() => {
		const from = previous.current;
		const node = camera.current;
		if (!from || !node) return;
		const key = id === "top" ? from.id : id;
		if (key !== "quest" && key !== "dream" && key !== "daily") {
			setOutgoing(undefined);
			return;
		}
		setOutgoing(from);
		node.dataset["slide"] = key;
		const style = getComputedStyle(node);
		const x = Number(style.getPropertyValue("--slide-x"));
		const y = Number(style.getPropertyValue("--slide-y"));
		const resting = "translate(0px,0px)";
		const translated = `translate(${x}px,${y}px)`;
		const animation = node.animate(
			[
				{ transform: id === "top" ? translated : resting },
				{ transform: id === "top" ? resting : translated },
			],
			{
				duration: Number(style.getPropertyValue("--slide-duration")),
				easing: style.getPropertyValue("--slide-ease").trim(),
			},
		);
		animation.onfinish = () => setOutgoing(undefined);
		return () => {
			animation.onfinish = null;
			animation.cancel();
		};
	}, [id]);
	const moving = id === "top" ? outgoing?.id : id;
	return (
		<div data-transition="" data-view={id} ref={camera}>
			{outgoing && moving && (
				<div
					data-bridge={moving}
					style={{ backgroundImage: image(backgrounds[moving] + 10) }}
				/>
			)}
			{outgoing && <ScenePanel key={outgoing.id} scene={outgoing} inactive />}
			<ScenePanel key={id} scene={scene} inactive={false} />
		</div>
	);
}
