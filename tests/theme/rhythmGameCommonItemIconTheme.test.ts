import { describe, expect, it } from "vitest";
import { getRhythmGameCommonItemImageRect } from "../../src/theme/rhythmGameCommonItemIcon";

describe("5.1.0スクショウ共通アイテムicon", () => {
	it("Item・Music・Stickerの6.25% insetを100pxへ変換する", () => {
		for (const kind of ["item", "music", "sticker"] as const) {
			expect(getRhythmGameCommonItemImageRect(kind)).toEqual({
				left: 6.25,
				top: 6.25,
				width: 87.5,
				height: 87.5,
			});
		}
	});

	it("CardとEmojiの個別anchorを100pxへ変換する", () => {
		const card = getRhythmGameCommonItemImageRect("card");
		expect(card.left).toBeCloseTo(13.63636553287506);
		expect(card.top).toBe(0);
		expect(card.width).toBeCloseTo(72.72726595401764);
		expect(card.height).toBe(100);
		expect(getRhythmGameCommonItemImageRect("emoji")).toEqual({
			left: 20,
			top: 20,
			width: 60,
			height: 60,
		});
	});
});
