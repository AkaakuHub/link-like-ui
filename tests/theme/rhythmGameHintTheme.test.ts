import { describe, expect, it } from "vitest";
import { getRhythmGameHintPageState } from "../../src/theme/rhythmGameHint";

describe("5.1.0スクショウ詳細・ヒントPopup", () => {
	it("先頭と末尾でAPKどおり片側の矢印だけを無効化する", () => {
		expect(getRhythmGameHintPageState(0, 3)).toEqual({
			backDisabled: true,
			nextDisabled: false,
			page: 0,
		});
		expect(getRhythmGameHintPageState(2, 3)).toEqual({
			backDisabled: false,
			nextDisabled: true,
			page: 2,
		});
	});

	it("範囲外のpageを有効範囲へ制限する", () => {
		expect(getRhythmGameHintPageState(-1, 3).page).toBe(0);
		expect(getRhythmGameHintPageState(4, 3).page).toBe(2);
		expect(() => getRhythmGameHintPageState(0, 0)).toThrow(RangeError);
	});
});
