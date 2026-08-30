export const LINK_LIKE_UI_FRAME_RATE = 60;

type DialogScaleDirection = "open" | "close";
type QuartEase = "in" | "out";

const multiplyFloat = (left: number, right: number) =>
	Math.fround(left * right);

const quartProgress = (ease: QuartEase, time: number, duration: number) => {
	let progress = Math.fround(time / Math.fround(duration));
	if (ease === "out") {
		progress = Math.fround(progress - 1);
		const fourthPower = multiplyFloat(
			multiplyFloat(multiplyFloat(progress, progress), progress),
			progress,
		);
		return Math.fround(-Math.fround(fourthPower - 1));
	}

	return multiplyFloat(
		multiplyFloat(multiplyFloat(progress, progress), progress),
		progress,
	);
};

const dialogEase = (direction: DialogScaleDirection): QuartEase =>
	direction === "open" ? "out" : "in";

export function createDialogScaleKeyframes(
	direction: DialogScaleDirection,
	durationSeconds: number,
	initialScale: number,
) {
	const frameCount = Math.round(durationSeconds * LINK_LIKE_UI_FRAME_RATE);
	const startScale = direction === "open" ? initialScale : 1;
	const endScale = direction === "open" ? 1 : initialScale;
	const keyframes: Record<string, { transform: string }> = {};

	for (let frame = 0; frame <= frameCount; frame += 1) {
		const time = Math.fround(Math.fround(frame) / LINK_LIKE_UI_FRAME_RATE);
		const progress = Math.fround(time / Math.fround(durationSeconds));
		const change = Math.fround(Math.fround(endScale) - Math.fround(startScale));
		const scale = Math.fround(
			Math.fround(startScale) +
				multiplyFloat(
					change,
					quartProgress(dialogEase(direction), time, durationSeconds),
				),
		);
		keyframes[`${progress * 100}%`] = { transform: `scale(${scale})` };
	}

	return keyframes;
}

export function createDialogOpacityKeyframes(
	direction: DialogScaleDirection,
	durationSeconds: number,
	ease: QuartEase = dialogEase(direction),
) {
	const frameCount = Math.round(durationSeconds * LINK_LIKE_UI_FRAME_RATE);
	const startOpacity = direction === "open" ? 0 : 1;
	const endOpacity = direction === "open" ? 1 : 0;
	const keyframes: Record<string, { opacity: number }> = {};

	for (let frame = 0; frame <= frameCount; frame += 1) {
		const time = Math.fround(Math.fround(frame) / LINK_LIKE_UI_FRAME_RATE);
		const progress = Math.fround(time / Math.fround(durationSeconds));
		const opacity = Math.fround(
			startOpacity +
				multiplyFloat(
					Math.fround(endOpacity - startOpacity),
					quartProgress(ease, time, durationSeconds),
				),
		);
		keyframes[`${progress * 100}%`] = { opacity };
	}

	return keyframes;
}
