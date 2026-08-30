const asset = (name: string): string =>
	`url("${new URL(`../assets/schoolIdolStage/${name}.png`, import.meta.url).href}")`;

export const schoolIdolStageButtonPrimaryImage = asset(
	"ui_sukusute_btn_02_yellow",
);

export const schoolIdolStageButtonSecondaryImage = asset(
	"ui_sukusute_btn_02_blue",
);

export const schoolIdolStageButtonErrorImage = asset("ui_sukusute_btn_02_red");

export const schoolIdolStageButtonDisabledImage = asset(
	"ui_sukusute_btn_04_off",
);
