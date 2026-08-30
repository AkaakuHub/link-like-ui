type PlayerRateDifficulty = "normal" | "hard" | "expert" | "master";

type PlayerRateEntry = {
	difficulty: PlayerRateDifficulty;
	musicLevel: number;
	musicRate: number;
	musicTitle: string;
	technicalScore: number;
};

type PlayerRateDisplayEntry = PlayerRateEntry | null;

export function fillPlayerRateEntries(
	entries: readonly PlayerRateEntry[],
): PlayerRateDisplayEntry[] {
	if (entries.length >= 30) return entries.slice();
	return [
		...entries,
		...Array<PlayerRateDisplayEntry>(30 - entries.length).fill(null),
	];
}

export function formatPlayerRate(value: number): string {
	return Math.trunc(value).toLocaleString("ja-JP");
}

export function formatPlayerRateTechnicalScore(value: number): string {
	return value.toFixed(4);
}

export function getPlayerRateDifficultyLabel(
	difficulty: PlayerRateDifficulty,
): string {
	return difficulty.toUpperCase();
}
