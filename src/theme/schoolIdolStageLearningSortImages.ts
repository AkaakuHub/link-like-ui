const asset = (name: string): string =>
	`url("${new URL(`../assets/schoolIdolStage/${name}.png`, import.meta.url).href}")`;

export const schoolIdolStageLearningSortImages = {
	radioOff: asset("ui_sukusute_radiobtn_off"),
	radioOn: asset("ui_sukusute_radiobtn_on"),
} as const;
