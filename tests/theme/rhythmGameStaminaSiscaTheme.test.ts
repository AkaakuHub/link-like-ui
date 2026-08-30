import { describe, expect, it } from "vitest";
import { rhythmGameStaminaSiscaTokens } from "../../src/theme/rhythmGameStaminaSiscaTokens";

describe("5.1.0スクショウSIsCa回復テーマ", () => {
	it("stretchされたBodyとFooterをroot上端座標へ変換する", () => {
		expect(rhythmGameStaminaSiscaTokens.body).toEqual({
			top: 50,
			height: 887 - 215.89999389648438,
		});
		expect(rhythmGameStaminaSiscaTokens.actions.top).toBe(
			887 - (168 - 2.10028076171875),
		);
		expect(rhythmGameStaminaSiscaTokens.details.top).toBe(373);
		expect(rhythmGameStaminaSiscaTokens.details.triangleTop).toBe(
			406.79998779296875 - 373,
		);
	});

	it("bottom anchorのFooter button中心を左上座標へ変換する", () => {
		expect(rhythmGameStaminaSiscaTokens.actions.buttonLeft).toEqual([
			820 / 2 - 174.78317260742188 - 308 / 2,
			820 / 2 + 174.4270477294922 - 308 / 2,
		]);
	});

	it("共通insetからItem・Daily・SIsCaのBody高を算出する", () => {
		const { popup } = rhythmGameStaminaSiscaTokens;
		const bodyInset = popup.height - rhythmGameStaminaSiscaTokens.body.height;

		expect([popup.itemHeight, popup.dailyHeight, popup.height]).toEqual([
			653, 755, 887,
		]);
		expect(
			[popup.itemHeight, popup.dailyHeight, popup.height].map(
				(height) => height - bodyInset,
			),
		).toEqual([437.1000061035156, 539.1000061035156, 671.1000061035156]);
	});
});
