import {
	schoolIdolStageButtonPrimaryImage,
	schoolIdolStageButtonSecondaryImage,
} from "./schoolIdolStageImages";
import { schoolIdolStageLearningUnreleasedImages as images } from "./schoolIdolStageLearningUnreleasedImages";

export const schoolIdolStageLearningUnreleasedTokens = {
	popup: {
		width: 1058,
		height: 718,
		borderWidth: 190,
		borderSlice: "190 fill",
		backgroundImage: images.window,
	},
	title: {
		left: (1058 - 319.1881713867188) / 2,
		top: 60,
		width: 319.1881713867188,
		height: 64,
		fontSize: 52,
		outlineColor: "#629ab4",
	},
	line: {
		left: 81,
		firstTop: 147.6999969482422,
		secondLeft: 81.0999755859375,
		secondTop: 483,
		width: 900,
		height: 6,
		image: images.line,
	},
	message: {
		left: 79,
		top: 300,
		width: 900,
		height: 50,
		yellowFontSize: 30,
		blueFontSize: 40,
	},
	footer: {
		top: 456,
		height: 262,
		buttonLeft: 393,
		buttonTop: 75,
		buttonWidth: 272,
		buttonHeight: 112,
		buttonFontSize: 40,
		buttonBorderWidth: "28px 28px 40px",
		buttonBorderSlice: "28 28 40 28 fill",
		yellowImage: schoolIdolStageButtonPrimaryImage,
		blueImage: schoolIdolStageButtonSecondaryImage,
		yellowOutlineColor: "rgb(144 68 44 / 0.4313725531101227)",
		blueOutlineColor: "rgb(44 96 144 / 0.4313725531101227)",
	},
	colors: {
		manualText: "#000000",
		message: "#ffffff",
	},
} as const;
