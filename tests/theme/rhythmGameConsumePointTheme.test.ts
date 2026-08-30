import { describe, expect, it } from "vitest";
import { rhythmGameConsumePointTokens } from "../../src/theme/rhythmGameConsumePointTokens";

describe("5.1.0スクショウプレイPt.設定テーマ", () => {
	it("centerとbottom anchorを左上基準へ変換する", () => {
		const { actions, reward, selection } = rhythmGameConsumePointTokens;

		expect(selection.buttonLeft).toEqual([
			410 - 307 - 42,
			410 - 183 - 62,
			410 + 183 - 62,
			410 + 307 - 42,
		]);
		expect(reward.containerTop).toBe(568 / 2);
		expect(reward.labelLeft).toBe(
			313 / 2 - 33.37901306152344 - (313 - 124.46389770507812) / 2,
		);
		expect(reward.valueLeft).toBe(
			313 / 2 + 104.29692840576172 - (313 - 225.5561981201172) / 2,
		);
		expect(actions.buttonTop).toBe(568 - 86.41462707519531 - 88 / 2);
		expect(actions.textStrokeWidth).toBe(
			0.30000001192092896 * 0.800000011920929 * 5,
		);
	});
});
