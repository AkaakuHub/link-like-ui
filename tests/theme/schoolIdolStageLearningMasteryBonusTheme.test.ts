import { describe, expect, it } from "vitest";
import {
	getLearningMasteryBonusCellHeight,
	getLearningMasteryBonusGeometry,
} from "../../src/theme/schoolIdolStageLearningMasteryBonusGeometry";

describe("5.1.0スクステ習得済み楽曲マスタリーボーナステーマ", () => {
	it("10人目からキャラクター名と本文を100px下げて本文高を縮める", () => {
		expect(getLearningMasteryBonusGeometry(9)).toEqual({
			bodyHeight: 930,
			bodyTop: 370,
			memberNameTop: 279,
		});
		expect(getLearningMasteryBonusGeometry(11)).toEqual({
			bodyHeight: 830,
			bodyTop: 470,
			memberNameTop: 379,
		});
	});

	it("習得スキル数から詳細セル高を算出する", () => {
		expect(getLearningMasteryBonusCellHeight(0)).toBe(300);
		expect(getLearningMasteryBonusCellHeight(1)).toBe(350);
		expect(getLearningMasteryBonusCellHeight(2)).toBe(505);
	});
});
