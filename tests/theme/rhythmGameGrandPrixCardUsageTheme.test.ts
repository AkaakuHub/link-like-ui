import { describe, expect, it } from "vitest";
import {
	formatCardUsage,
	hasGrandPrixCardUsageData,
	toCardUsagePercentage,
} from "../../src/theme/rhythmGameGrandPrixCardUsage";
import { rhythmGameGrandPrixCardUsageTokens } from "../../src/theme/rhythmGameGrandPrixCardUsageTokens";

describe("5.1.0スクショウカード使用率Popup", () => {
	it("APIの整数使用率を百分率へ変換し小数点以下2桁で表示する", () => {
		expect(toCardUsagePercentage(7523)).toBe(75.23);
		expect(formatCardUsage(75.23)).toBe("75.23");
		expect(formatCardUsage(2)).toBe("2.00");
	});

	it("利用情報とシリーズ内カードの両方がある場合だけ一覧を表示する", () => {
		expect(hasGrandPrixCardUsageData(1, 1)).toBe(true);
		expect(hasGrandPrixCardUsageData(0, 1)).toBe(false);
		expect(hasGrandPrixCardUsageData(1, 0)).toBe(false);
	});

	it("5列グリッドの横幅をPrefab値から復元する", () => {
		const { body, card } = rhythmGameGrandPrixCardUsageTokens;
		expect(
			body.gridHorizontalPadding * 2 +
				card.width * body.columns +
				body.gridGap * (body.columns - 1),
		).toBe(rhythmGameGrandPrixCardUsageTokens.popup.width);
	});
});
