type RhythmGameReceiveItemLayout = "normal" | "scroll";

export function getRhythmGameReceiveItemLayout(
	rewardCount: number,
): RhythmGameReceiveItemLayout {
	if (!Number.isInteger(rewardCount) || rewardCount < 0) {
		throw new RangeError("rewardCountは0以上の整数である必要があります");
	}
	return rewardCount < 6 ? "normal" : "scroll";
}
