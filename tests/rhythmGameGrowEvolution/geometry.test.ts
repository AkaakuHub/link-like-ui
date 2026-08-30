import { describe, expect, it } from "vitest";
import { getRhythmGameGrowEvolutionGeometry } from "../../src/theme/rhythmGameGrowEvolution";

describe("getRhythmGameGrowEvolutionGeometry", () => {
	it("APKの全表示状態では高さ803になる", () => {
		expect(
			getRhythmGameGrowEvolutionGeometry({
				messageVisible: true,
				resourceCount: 5,
				skillApVisible: true,
			}),
		).toEqual({
			bodyHeight: 533,
			parameterHeight: 124,
			popupHeight: 803,
			resourceHeight: 233,
			resourceRows: 1,
		});
	});

	it("6件目の素材でGridを2行へ増やす", () => {
		expect(
			getRhythmGameGrowEvolutionGeometry({
				messageVisible: false,
				resourceCount: 6,
				skillApVisible: false,
			}),
		).toEqual({
			bodyHeight: 511,
			parameterHeight: 72,
			popupHeight: 781,
			resourceHeight: 333,
			resourceRows: 2,
		});
	});

	it("素材数は正の整数だけを受け付ける", () => {
		expect(() =>
			getRhythmGameGrowEvolutionGeometry({
				messageVisible: false,
				resourceCount: 0,
				skillApVisible: false,
			}),
		).toThrow(RangeError);
	});
});
