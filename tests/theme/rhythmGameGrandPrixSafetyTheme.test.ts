import { describe, expect, it } from "vitest";
import {
	formatGrandPrixSafetyText,
	getGrandPrixSafetyPaddingTop,
} from "../../src/theme/rhythmGameGrandPrixSafety";

describe("5.1.0スクショウランキングスコア獲得Popup", () => {
	it("月日とランキングスコアをAPKの書式で表示する", () => {
		expect(formatGrandPrixSafetyText(8, 3, 123456789)).toBe(
			"08月03日のランキングスコアにセーフティが適用され、\n123,456,789のランキングスコアを獲得しました。",
		);
	});

	it("項目数に応じて上paddingを切り替える", () => {
		expect(getGrandPrixSafetyPaddingTop(1)).toBe(136);
		expect(getGrandPrixSafetyPaddingTop(2)).toBe(87);
		expect(getGrandPrixSafetyPaddingTop(3)).toBe(30);
		expect(getGrandPrixSafetyPaddingTop(4)).toBe(30);
	});
});
