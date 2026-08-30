import { describe, expect, it } from "vitest";
import { getRhythmGameTextPopupHeight } from "../../src/theme/rhythmGameTextPopup";

describe("5.1.0スクショウ本文Popup", () => {
	it("短い本文はtitleの有無にかかわらずBody最小高を使う", () => {
		expect(getRhythmGameTextPopupHeight(218, false)).toBe(488);
		expect(getRhythmGameTextPopupHeight(218, true)).toBe(488);
	});

	it("長い本文はtitleと本文の合計高でPopupを伸ばす", () => {
		expect(getRhythmGameTextPopupHeight(400, false)).toBe(578);
		expect(getRhythmGameTextPopupHeight(400, true)).toBe(638);
		expect(() => getRhythmGameTextPopupHeight(-1, false)).toThrow(RangeError);
	});
});
