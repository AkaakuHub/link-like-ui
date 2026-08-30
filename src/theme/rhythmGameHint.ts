type RhythmGameHintPageState = {
	backDisabled: boolean;
	nextDisabled: boolean;
	page: number;
};

export function getRhythmGameHintPageState(
	requestedPage: number,
	pageCount: number,
): RhythmGameHintPageState {
	if (!Number.isInteger(pageCount) || pageCount < 1) {
		throw new RangeError("pageCountは1以上の整数である必要があります");
	}
	const page = Math.min(Math.max(Math.trunc(requestedPage), 0), pageCount - 1);
	return {
		backDisabled: page === 0,
		nextDisabled: page === pageCount - 1,
		page,
	};
}
