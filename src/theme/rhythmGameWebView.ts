import { rhythmGameWebViewTokens } from "./rhythmGameWebViewTokens";

export function getRhythmGameWebViewVerticalLayout(canvasHeight: number) {
	if (!Number.isFinite(canvasHeight) || canvasHeight <= 40) {
		throw new RangeError(
			"canvasHeightは40より大きい有限値である必要があります",
		);
	}
	const popupHeight = canvasHeight - 40;
	return {
		popupHeight,
		viewportTop: rhythmGameWebViewTokens.header.height,
		viewportHeight: popupHeight - 362,
		footerTop: popupHeight - rhythmGameWebViewTokens.footer.height,
	};
}
