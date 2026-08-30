import { describe, expect, it } from "vitest";
import { rhythmGameAutoConfigTokens } from "../../src/theme/rhythmGameAutoConfigTokens";

describe("5.1.0スクショウAUTOプレイ設定テーマ", () => {
	it("Prefabのlayout groupをroot座標へ変換する", () => {
		expect(rhythmGameAutoConfigTokens.popup).toMatchObject({
			width: 1080,
			height: 965,
			borderRadius: 32,
		});
		expect(rhythmGameAutoConfigTokens.body).toMatchObject({
			top: 110,
			height: 965 - 275.8999938964844,
			paddingTop: 47,
			paddingInline: 57,
		});
		expect(rhythmGameAutoConfigTokens.item.sectionTop).toBe(286 + 24);
		expect(rhythmGameAutoConfigTokens.item.rowTop).toBe(
			rhythmGameAutoConfigTokens.item.sectionTop + 60 + 30,
		);
	});

	it("footerのbottom anchorをCSS左端へ変換する", () => {
		expect(rhythmGameAutoConfigTokens.actions.buttonLeft).toEqual([
			1080 / 2 - 174.78317260742188 - 308 / 2,
			1080 / 2 + 174.4270477294922 - 308 / 2,
		]);
	});
});
