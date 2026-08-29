const LINK_LIKE_REFERENCE_WIDTH = 1080;
const LINK_LIKE_REFERENCE_HEIGHT = 1920;
const LINK_LIKE_CSS_REFERENCE_WIDTH = 360;

const cssReferenceScale =
	LINK_LIKE_CSS_REFERENCE_WIDTH / LINK_LIKE_REFERENCE_WIDTH;

export function unityToCssPixels(unityPixels: number): number {
	return unityPixels * cssReferenceScale;
}

export function unityToCssLength(unityPixels: number): string {
	if (unityPixels === 0) return "0px";

	const magnitude = Math.abs(unityPixels);
	const scaledLength = `min(${(magnitude / LINK_LIKE_REFERENCE_WIDTH) * 100}vw, ${(magnitude / LINK_LIKE_REFERENCE_HEIGHT) * 100}dvh)`;
	return unityPixels < 0 ? `calc(-1 * ${scaledLength})` : scaledLength;
}

export function calculateExpandScale(
	viewportWidth: number,
	viewportHeight: number,
): number {
	return Math.min(
		viewportWidth / LINK_LIKE_REFERENCE_WIDTH,
		viewportHeight / LINK_LIKE_REFERENCE_HEIGHT,
	);
}

export function scaleUnityPixels(
	unityPixels: number,
	viewportWidth: number,
	viewportHeight: number,
): number {
	return unityPixels * calculateExpandScale(viewportWidth, viewportHeight);
}
