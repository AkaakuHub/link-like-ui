export function getRhythmGameGrowEvolutionResultHeight(
	skillApVisible: boolean,
): number {
	const parameterHeight = skillApVisible ? 94 : 42;
	return 531.4814453125 + 30 + parameterHeight + 168;
}
