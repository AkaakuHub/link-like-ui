export function createQuestLiveGaugeMask(
	value: number,
	min: number,
	max: number,
): string {
	if (
		!Number.isFinite(value) ||
		!Number.isFinite(min) ||
		!Number.isFinite(max) ||
		min >= max ||
		value < min ||
		value > max
	) {
		throw new Error("スクステgauge値が範囲外です");
	}

	const emptyPercentage = 100 - ((value - min) / (max - min)) * 100;
	return `conic-gradient(from 0deg, transparent 0 ${emptyPercentage}%, #000 ${emptyPercentage}% 100%)`;
}
