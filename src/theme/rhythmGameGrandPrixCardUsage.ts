export function toCardUsagePercentage(apiUsage: number): number {
	return apiUsage / 100;
}

export function formatCardUsage(usage: number): string {
	return usage.toFixed(2);
}

export function hasGrandPrixCardUsageData(
	topUsedCardCount: number,
	seriesCardCount: number,
): boolean {
	return topUsedCardCount >= 1 && seriesCardCount > 0;
}
