import { rhythmGameDeckDetailParamImages } from "./rhythmGameDeckDetailImages";

const asset = (name: string): string =>
	`url("${new URL(`../assets/schoolIdolStageLearningFilter/${name}.png`, import.meta.url).href}")`;
const bonusAsset = (name: string): string =>
	`url("${new URL(`../assets/schoolIdolStageLearningFilter/bonus/${name}.png`, import.meta.url).href}")`;
const memberAsset = (name: string): string =>
	`url("${new URL(`../assets/schoolIdolStageLearningFilter/member/${name}.png`, import.meta.url).href}")`;

export const schoolIdolStageLearningFilterImages = {
	checkboxOff: asset("ui_sukusute_checkbox_off"),
	checkboxOn: asset("ui_sukusute_checkbox_on"),
	titleBar: asset("ui_sukusute_obi_02"),
	scrollbarTrack: asset("ui_sukusute_bar_scroll_base"),
	scrollbarHandle: asset("ui_sukusute_bar_scroll"),
	appeal: rhythmGameDeckDetailParamImages,
	bonus: {
		1: bonusAsset("icon_music_mastery_skill_01"),
		2: bonusAsset("icon_music_mastery_skill_02"),
		3: bonusAsset("icon_music_mastery_skill_03"),
		4: bonusAsset("icon_music_mastery_skill_04"),
	},
	member: {
		1021: memberAsset("icon_face_sd_1021_01"),
		1022: memberAsset("icon_face_sd_1022_01"),
		1023: memberAsset("icon_face_sd_1023_01"),
		1031: memberAsset("icon_face_sd_1031_01"),
		1032: memberAsset("icon_face_sd_1032_01"),
		1033: memberAsset("icon_face_sd_1033_01"),
		1041: memberAsset("icon_face_sd_1041_01"),
		1042: memberAsset("icon_face_sd_1042_01"),
		1043: memberAsset("icon_face_sd_1043_01"),
		1051: memberAsset("icon_face_sd_1051_01"),
		1052: memberAsset("icon_face_sd_1052_01"),
	},
} as const;
