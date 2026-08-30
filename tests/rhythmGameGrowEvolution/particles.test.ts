import { describe, expect, it } from "vitest";
import {
	createEvolutionParticles,
	evaluateParticleGradient,
	evolutionParticleSystems,
} from "../../src/theme/rhythmGameGrowEvolutionAnimationParticles";

describe("特訓静止画演出のParticleSystem", () => {
	it("円周shapeとTransform scaleから開始・終了座標を算出する", () => {
		const randomValues = [0.3, 0, 0.5];
		const particle = createEvolutionParticles(
			{ ...evolutionParticleSystems.introOne, count: 1 },
			() => randomValues.shift() ?? 0,
		)[0];

		expect(particle?.startX).toBeCloseTo(30 * 0.15000000596046448, 14);
		expect(particle?.startY).toBeCloseTo(0, 14);
		expect(particle?.endX).toBeCloseTo(
			(30 + 50 * 0.800000011920929) * 0.15000000596046448,
			14,
		);
		expect(particle?.endY).toBeCloseTo(0, 14);
		expect(particle?.size).toBeCloseTo(4 * 0.15000000596046448, 14);
	});

	it("保存Gradientの色keyとalpha keyを独立して補間する", () => {
		const color = evaluateParticleGradient(
			evolutionParticleSystems.starOne.gradient,
			31710 / 65535,
		);

		expect(color[3]).toBe(1);
		expect(color[0]).toBe(1);
		expect(color[1]).toBeGreaterThan(0.8630934357643127);
		expect(color[1]).toBeLessThan(1);
	});
});
