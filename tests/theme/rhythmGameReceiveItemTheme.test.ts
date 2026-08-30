import { describe, expect, it } from "vitest";
import { getRhythmGameReceiveItemLayout } from "../../src/theme/rhythmGameReceiveItem";

describe("5.1.0スクショウ獲得プライズ一覧Popup", () => {
	it("5件以下を通常Gridへ割り当てる", () => {
		expect(getRhythmGameReceiveItemLayout(0)).toBe("normal");
		expect(getRhythmGameReceiveItemLayout(5)).toBe("normal");
	});

	it("6件以上をScroll Gridへ割り当てる", () => {
		expect(getRhythmGameReceiveItemLayout(6)).toBe("scroll");
		expect(getRhythmGameReceiveItemLayout(30)).toBe("scroll");
		expect(() => getRhythmGameReceiveItemLayout(1.5)).toThrow(RangeError);
	});
});
