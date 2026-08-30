const asset = (name: string): string =>
	`url("${new URL(`../assets/schoolIdolStage/${name}.png`, import.meta.url).href}")`;

export const schoolIdolStageLearningUnreleasedImages = {
	line: asset("ui_sukusute_line_01"),
	window: asset("ui_sukusute_window_01"),
} as const;
