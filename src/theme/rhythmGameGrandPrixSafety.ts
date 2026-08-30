export function formatGrandPrixSafetyText(
	month: number,
	day: number,
	score: number,
): string {
	const date = `${String(month).padStart(2, "0")}月${String(day).padStart(2, "0")}日`;
	return `${date}のランキングスコアにセーフティが適用され、\n${score.toLocaleString("ja-JP")}のランキングスコアを獲得しました。`;
}

export function getGrandPrixSafetyPaddingTop(itemCount: number): number {
	if (itemCount === 1) return 136;
	if (itemCount === 2) return 87;
	return 30;
}
