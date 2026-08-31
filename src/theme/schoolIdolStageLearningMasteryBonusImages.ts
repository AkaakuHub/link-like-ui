import { schoolIdolStageButtonPrimaryImage } from "./schoolIdolStageImages";
import { schoolIdolStageLearningFilterImages as filterImages } from "./schoolIdolStageLearningFilterImages";
import { schoolIdolStageLearningUnreleasedImages as sharedImages } from "./schoolIdolStageLearningUnreleasedImages";

const asset = (name: string): string =>
	`url("${new URL(`../assets/schoolIdolStageLearningMasteryBonus/${name}.png`, import.meta.url).href}")`;
const memberNameAsset = (id: string): string =>
	`url("${new URL(`../assets/schoolIdolStageLearningMasteryBonus/memberName/learning_member_name_${id}.png`, import.meta.url).href}")`;

export const schoolIdolStageLearningMasteryBonusImages = {
	window: sharedImages.window,
	line: sharedImages.line,
	button: schoolIdolStageButtonPrimaryImage,
	memberSelect: asset("member_icon_waku"),
	section: asset("ui_sukusute_obi_02_ctr"),
	skillLine: asset("ui_sukusute_line_02"),
	members: filterImages.member,
	memberNames: {
		1021: memberNameAsset("1021"),
		1022: memberNameAsset("1022"),
		1023: memberNameAsset("1023"),
		1031: memberNameAsset("1031"),
		1032: memberNameAsset("1032"),
		1033: memberNameAsset("1033"),
		1041: memberNameAsset("1041"),
		1042: memberNameAsset("1042"),
		1043: memberNameAsset("1043"),
		1051: memberNameAsset("1051"),
		1052: memberNameAsset("1052"),
	},
	skills: filterImages.bonus,
} as const;
