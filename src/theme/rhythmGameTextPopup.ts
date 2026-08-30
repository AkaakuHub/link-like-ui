import { rhythmGameTextPopupTokens } from "./rhythmGameTextPopupTokens";

export function getRhythmGameTextPopupHeight(
	textHeight: number,
	hasTitle: boolean,
): number {
	if (!Number.isFinite(textHeight) || textHeight < 0) {
		throw new RangeError("textHeightは0以上の有限値である必要があります");
	}
	const bodyContentHeight =
		textHeight + (hasTitle ? rhythmGameTextPopupTokens.title.height : 0);
	return (
		rhythmGameTextPopupTokens.layout.paddingTop +
		Math.max(
			rhythmGameTextPopupTokens.layout.bodyMinimumHeight,
			bodyContentHeight,
		) +
		rhythmGameTextPopupTokens.layout.footerHeight
	);
}
