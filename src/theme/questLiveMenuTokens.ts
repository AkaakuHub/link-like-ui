import {
	questLiveMenuLineImage,
	questLiveMenuWindowImage,
} from "./questLiveMenuImages";
import { unityToCssLength } from "./scale";

export const questLiveMenuTokens = {
	dialog: {
		width: unityToCssLength(1058),
		height: unityToCssLength(1518),
		backgroundImage: questLiveMenuWindowImage,
		backgroundBorderWidth: unityToCssLength(190),
		backgroundSlice: "190 fill",
	},
	title: {
		top: unityToCssLength(54),
		left: unityToCssLength(79),
		width: unityToCssLength(900),
		height: unityToCssLength(80),
		fontSize: unityToCssLength(52),
	},
	line: {
		left: unityToCssLength(79),
		width: unityToCssLength(900),
		height: unityToCssLength(6),
		firstTop: unityToCssLength(144),
		secondTop: unityToCssLength(904),
		image: questLiveMenuLineImage,
	},
	menuButtons: {
		top: unityToCssLength(597),
		left: unityToCssLength(127),
		width: unityToCssLength(804),
		gap: unityToCssLength(44),
		height: unityToCssLength(122),
		settingsTop: unityToCssLength(747),
		settingsLeft: unityToCssLength(339),
	},
	tryCount: {
		top: unityToCssLength(924),
		left: unityToCssLength(79),
		width: unityToCssLength(900),
		height: unityToCssLength(60),
		fontSize: unityToCssLength(36),
	},
	actions: {
		top: unityToCssLength(999.1500854492188),
		left: unityToCssLength(265),
		width: unityToCssLength(528),
		gap: unityToCssLength(38),
	},
} as const;
