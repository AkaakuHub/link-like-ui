export const LINK_LIKE_UI_FRAME_RATE = 60;

type DialogScaleDirection = "open" | "close";
type QuartEase = "in" | "out";

const quartProgress = (ease: QuartEase, progress: number) =>
	ease === "out" ? 1 - (1 - progress) ** 4 : progress ** 4;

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
		const progress = frame / frameCount;
		const scale =
			startScale +
			(endScale - startScale) * quartProgress(dialogEase(direction), progress);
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
		const progress = frame / frameCount;
		const opacity =
			startOpacity +
			(endOpacity - startOpacity) * quartProgress(ease, progress);
		keyframes[`${progress * 100}%`] = { opacity };
	}

	return keyframes;
}
