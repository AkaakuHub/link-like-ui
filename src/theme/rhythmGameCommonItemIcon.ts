import { rhythmGameCommonItemIconTokens } from "./rhythmGameCommonItemIconTokens";

type RhythmGameCommonItemIconKind =
	| "item"
	| "card"
	| "music"
	| "sticker"
	| "emoji";

export function getRhythmGameCommonItemImageRect(
	kind: RhythmGameCommonItemIconKind,
) {
	const size = rhythmGameCommonItemIconTokens.root.width;
	if (kind === "card") {
		const left = size * rhythmGameCommonItemIconTokens.card.leftRatio;
		return {
			left,
			top: 0,
			width:
				size *
				(rhythmGameCommonItemIconTokens.card.rightRatio -
					rhythmGameCommonItemIconTokens.card.leftRatio),
			height: size,
		};
	}
	const insetRatio = rhythmGameCommonItemIconTokens[kind].insetRatio;
	const inset = size * insetRatio;
	return {
		left: inset,
		top: inset,
		width: size - inset * 2,
		height: size - inset * 2,
	};
}
