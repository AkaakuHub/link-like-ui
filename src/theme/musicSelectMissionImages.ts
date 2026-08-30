const asset = (name: string) =>
	`url("${new URL(`../assets/musicSelectMission/${name}.png`, import.meta.url).href}")`;

export const musicSelectMissionImages = {
	note: asset("ui_sc2_eighth_note"),
	star: asset("ui_sukusute_icon_star_ｌ"),
	rank: asset("ui_sc2_button_rank"),
	rankShine: asset("ui_sc2_button_rank_shine"),
	rankDeco1: asset("ui_sc2_button_rank_deco_01"),
	rankDeco2: asset("ui_sc2_button_rank_deco_02"),
	comboMask: asset("rhythmgame_scorecombokicon_mask"),
	comboShine: asset("ui_sc2_button_combo_shine"),
	classExplanation: asset("ui_sc2_ic_class_explanation"),
	rewardDetail: asset("ui_sc2_ic_footer_button_reward"),
	classMission: asset("ui_sc2_ic_class_d_mission1"),
	classTier: asset("ui_sc2_ic_class_tier"),
	missionComplete: asset("ui_sc2_mission_complete"),
} as const;
