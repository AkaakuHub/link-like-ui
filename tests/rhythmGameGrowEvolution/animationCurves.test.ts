import { describe, expect, it } from "vitest";
import {
	evaluateEvolutionStillCurve,
	evolutionStillCurves,
} from "../../src/theme/rhythmGameGrowEvolutionAnimationCurves";

describe("特訓静止画演出のAnimationClip curve", () => {
	it("進化前cardは155frameで非表示になる", () => {
		expect(
			evaluateEvolutionStillCurve(
				evolutionStillCurves.beforeCardOpacity,
				150 / 60,
			),
		).toBe(1);
		expect(
			evaluateEvolutionStillCurve(
				evolutionStillCurves.beforeCardOpacity,
				155 / 60,
			),
		).toBe(0);
	});

	it("進化後cardは210frameで1.08倍になる", () => {
		expect(
			evaluateEvolutionStillCurve(
				evolutionStillCurves.afterCardScale,
				210 / 60,
			),
		).toBe(1.0800000429153442);
	});

	it("導入sphereは85frameで5倍になる", () => {
		expect(
			evaluateEvolutionStillCurve(
				evolutionStillCurves.beginningSphereScale,
				85 / 60,
			),
		).toBeCloseTo(5, 14);
	});
});
