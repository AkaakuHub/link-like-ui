const iconColumns = 9;
const additionalIconRowOffset = 100;

export function getLearningMasteryBonusGeometry(characterCount: number) {
	if (!Number.isInteger(characterCount) || characterCount < 1) {
		throw new Error("characterCountは1以上の整数で指定してください");
	}
	const additionalRows = Math.max(
		0,
		Math.ceil(characterCount / iconColumns) - 1,
	);
	const offset = additionalRows * additionalIconRowOffset;
	return {
		bodyHeight: 930 - offset,
		bodyTop: 370 + offset,
		memberNameTop: 279 + offset,
	};
}

export function getLearningMasteryBonusCellHeight(skillCount: number) {
	if (!Number.isInteger(skillCount) || skillCount < 0) {
		throw new Error("skillCountは0以上の整数で指定してください");
	}
	return skillCount === 0 ? 300 : 195 + skillCount * 155;
}
