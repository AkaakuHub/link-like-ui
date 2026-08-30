import { describe, expect, it } from "vitest";
import {
	fillPlayerRateEntries,
	formatPlayerRate,
	formatPlayerRateTechnicalScore,
	getPlayerRateDifficultyLabel,
} from "../../src/theme/rhythmGamePlayerRate";

describe("5.1.0スクショウプレイヤーレート対象楽曲Popup", () => {
	it("実データを30件まで空セルで埋める", () => {
		const entry = {
			difficulty: "normal" as const,
			musicLevel: 10,
			musicRate: 1234,
			musicTitle: "楽曲タイトル",
			technicalScore: 123.45678,
		};
		const result = fillPlayerRateEntries([entry]);

		expect(result).toHaveLength(30);
		expect(result[0]).toBe(entry);
		expect(result.slice(1).every((item) => item === null)).toBe(true);
	});

	it("30件以上の実データは空セルを追加しない", () => {
		const entries = Array.from({ length: 31 }, (_, index) => ({
			difficulty: "master" as const,
			musicLevel: index,
			musicRate: index,
			musicTitle: String(index),
			technicalScore: index,
		}));

		expect(fillPlayerRateEntries(entries)).toEqual(entries);
	});

	it("数値と難易度をAPKの書式へ変換する", () => {
		expect(formatPlayerRate(1234567)).toBe("1,234,567");
		expect(formatPlayerRateTechnicalScore(123.45678)).toBe("123.4568");
		expect(getPlayerRateDifficultyLabel("expert")).toBe("EXPERT");
	});
});
