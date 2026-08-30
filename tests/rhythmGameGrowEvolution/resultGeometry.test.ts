import { describe, expect, it } from "vitest";
import { getRhythmGameGrowEvolutionResultHeight } from "../../src/theme/rhythmGameGrowEvolutionResult";

describe("getRhythmGameGrowEvolutionResultHeight", () => {
	it("スキルAP行を表示する場合は823.4814453125になる", () => {
		expect(getRhythmGameGrowEvolutionResultHeight(true)).toBe(823.4814453125);
	});

	it("スキルAP行を表示しない場合は771.4814453125になる", () => {
		expect(getRhythmGameGrowEvolutionResultHeight(false)).toBe(771.4814453125);
	});
});
