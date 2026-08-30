import {
	schoolIdolStageButtonPrimaryImage,
	schoolIdolStageButtonSecondaryImage,
} from "./schoolIdolStageImages";
import { schoolIdolStageLearningSortImages as images } from "./schoolIdolStageLearningSortImages";
import { schoolIdolStageLearningUnreleasedImages as sharedImages } from "./schoolIdolStageLearningUnreleasedImages";

export const schoolIdolStageLearningSortTokens = {
	popup: {
		width: 1002,
		height: 910,
		windowLeft: -27,
		windowTop: 96,
		windowWidth: 1056,
		windowHeight: 718,
		windowBorderWidth: 190,
		windowBorderSlice: "190 fill",
		windowImage: sharedImages.window,
	},
	title: {
		left: 13.660812377929688,
		top: 137.8000030517578,
		width: 977.8784027099609,
		height: 56,
		fontSize: 52,
		outlineColor: "#629ab4",
	},
	line: {
		left: 51,
		top: [243, 601],
		width: 900,
		height: 6,
		image: sharedImages.line,
	},
	options: {
		left: 51,
		top: 315,
		width: 900,
		height: 220,
		paddingLeft: 80,
		cellWidth: 350,
		cellHeight: 110,
		radioSize: 60,
		fontSize: 36,
		radioOffImage: images.radioOff,
		radioOnImage: images.radioOn,
	},
	actions: {
		top: 636.9000244140625,
		left: [57, 365, 673],
		buttonWidth: 272,
		buttonHeight: 112,
		fontSize: 40,
		borderWidth: "28px 28px 40px",
		borderSlice: "28 28 40 28 fill",
		yellowImage: schoolIdolStageButtonPrimaryImage,
		blueImage: schoolIdolStageButtonSecondaryImage,
		yellowOutlineColor: "rgb(144 68 44 / 0.4313725531101227)",
		blueOutlineColor: "rgb(44 96 144 / 0.4313725531101227)",
	},
	colors: { manualText: "#000000", savedText: "#ffffff" },
} as const;
