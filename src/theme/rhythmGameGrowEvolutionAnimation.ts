type RhythmGameGrowEvolutionAnimationType =
	| "stillWithChange"
	| "stillWithoutChange"
	| "inToLoopMovie"
	| "loopMovie";

const movieRarities = new Set([5, 9, 95, 99]);

export function getRhythmGameGrowEvolutionAnimationType(
	rarity: number,
	evolveTimes: number,
): RhythmGameGrowEvolutionAnimationType {
	if (rarity === 8) return "loopMovie";
	if (movieRarities.has(rarity)) {
		return evolveTimes === 0 ? "inToLoopMovie" : "loopMovie";
	}
	return evolveTimes === 0 ? "stillWithChange" : "stillWithoutChange";
}

export function getRhythmGameGrowEvolutionMovieSize(
	canvasWidth: number,
	canvasHeight: number,
	aspectRatio: number,
) {
	const canvasAspectRatio = canvasWidth / canvasHeight;
	if (aspectRatio > canvasAspectRatio) {
		return {
			width: canvasHeight * aspectRatio,
			height: canvasHeight,
		};
	}
	return {
		width: canvasWidth,
		height: canvasWidth / aspectRatio,
	};
}
