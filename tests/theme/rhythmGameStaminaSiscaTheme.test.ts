import { describe, expect, it } from "vitest";
import { rhythmGameItemDescriptionTokens } from "../../src/theme/rhythmGameItemDescriptionTokens";
import { rhythmGameStaminaListTokens } from "../../src/theme/rhythmGameStaminaListTokens";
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

	it("一覧Popupのstretch座標とセル内座標を左上基準へ変換する", () => {
		const { actions, body, cell, popup, scroll } = rhythmGameStaminaListTokens;

		expect(body.height).toBe(popup.height - 215.89999389648438);
		expect(actions.top).toBe(popup.height - (168 - 2.10028076171875));
		expect(actions.buttonLeft).toBe(popup.width / 2 - actions.buttonWidth / 2);
		expect(scroll.height).toBeCloseTo(body.height - scroll.top, 4);
		expect(cell.avatarLeft - cell.inset).toBe(29);
		expect(cell.valueTop.map((top) => top - cell.inset)).toEqual([67, 103]);
	});

	it("アイテム詳細Popupのstretch座標と中央anchorを左上基準へ変換する", () => {
		const { actions, body, item, popup } = rhythmGameItemDescriptionTokens;

		expect(body.height).toBe(popup.height - 215.89999389648438);
		expect(item.nameLeft).toBe(410 - item.nameWidth / 2);
		expect(actions.top).toBe(popup.height - (168 - 2.10028076171875));
		expect(actions.buttonLeft).toBe(popup.width / 2 - actions.buttonWidth / 2);
	});
});
