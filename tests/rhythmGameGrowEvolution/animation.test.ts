import { describe, expect, it } from "vitest";
import {
	getRhythmGameGrowEvolutionAnimationType,
	getRhythmGameGrowEvolutionMovieSize,
} from "../../src/theme/rhythmGameGrowEvolutionAnimation";

describe("getRhythmGameGrowEvolutionAnimationType", () => {
	it.each([
		[4, 0, "stillWithChange"],
		[4, 1, "stillWithoutChange"],
		[5, 0, "inToLoopMovie"],
		[5, 1, "loopMovie"],
		[8, 0, "loopMovie"],
		[8, 1, "loopMovie"],
		[9, 0, "inToLoopMovie"],
		[95, 0, "inToLoopMovie"],
		[99, 1, "loopMovie"],
	] as const)("rarity=%i、evolveTimes=%iでは%sになる", (rarity, evolveTimes, expected) => {
		expect(getRhythmGameGrowEvolutionAnimationType(rarity, evolveTimes)).toBe(
			expected,
		);
	});
});

describe("getRhythmGameGrowEvolutionMovieSize", () => {
	it("UR動画を1080×1920のCanvasへ内接させる", () => {
		expect(getRhythmGameGrowEvolutionMovieSize(1080, 1920, 0.5625)).toEqual({
			width: 1080,
			height: 1920,
		});
	});

	it("DR動画を1080×1920のCanvasへ高さ基準で配置する", () => {
		expect(getRhythmGameGrowEvolutionMovieSize(1080, 1920, 1.7777778)).toEqual({
			width: 3413.333376,
			height: 1920,
		});
	});
});
