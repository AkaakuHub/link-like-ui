type RhythmGameGrowEvolutionGeometryInput = {
	messageVisible: boolean;
	resourceCount: number;
	skillApVisible: boolean;
};

type RhythmGameGrowEvolutionGeometry = {
	bodyHeight: number;
	parameterHeight: number;
	popupHeight: number;
	resourceHeight: number;
	resourceRows: number;
};

const resourcesPerRow = 5;

export function getRhythmGameGrowEvolutionGeometry({
	messageVisible,
	resourceCount,
	skillApVisible,
}: RhythmGameGrowEvolutionGeometryInput): RhythmGameGrowEvolutionGeometry {
	if (!Number.isInteger(resourceCount) || resourceCount < 1) {
		throw new RangeError("resourceCount must be a positive integer");
	}

	const resourceRows = Math.ceil(resourceCount / resourcesPerRow);
	const parameterHeight = skillApVisible ? 124 : 72;
	const resourceHeight = 133 + resourceRows * 100;
	const bodyHeight =
		40 + parameterHeight + (messageVisible ? 70 : 0) + resourceHeight + 6 + 60;

	return {
		bodyHeight,
		parameterHeight,
		popupHeight: 120 + bodyHeight + 150,
		resourceHeight,
		resourceRows,
	};
}
