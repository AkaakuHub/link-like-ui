import { describe, expect, it } from "vitest";
import { rhythmGamePauseTokens } from "../../src/theme/rhythmGamePauseTokens";

describe("5.1.0スクショウ一時停止テーマ", () => {
	it("3種類のrootとButton位置をPrefab座標へ変換する", () => {
		expect(rhythmGamePauseTokens.select).toMatchObject({
			width: 1024,
			height: 480,
			buttonTop: 202,
			buttonLeft: [50, 358, 666],
		});
		expect(rhythmGamePauseTokens.backConfirmation).toMatchObject({
			width: 820,
			height: 600,
			bodyTop: 188,
		});
		expect(rhythmGamePauseTokens.autoConfirmation).toMatchObject({
			width: 820,
			height: 532,
			bodyTop: 236,
		});
		expect(rhythmGamePauseTokens.actions.buttonLeft).toEqual([
			820 / 2 - 174.78317260742188 - 308 / 2,
			820 / 2 + 174.4270477294922 - 308 / 2,
		]);
	});
});
