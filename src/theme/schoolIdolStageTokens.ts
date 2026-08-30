import { unityToCssLength } from "./scale";
import {
	schoolIdolStageButtonDisabledImage,
	schoolIdolStageButtonErrorImage,
	schoolIdolStageButtonPrimaryImage,
	schoolIdolStageButtonSecondaryImage,
} from "./schoolIdolStageImages";

export const schoolIdolStageTokens = {
	button: {
		width: unityToCssLength(528),
		height: unityToCssLength(122),
		fontSize: unityToCssLength(40),
		fontFamily: '"Rodin Pro EB", sans-serif',
		fontWeight: 800,
		labelBottomPadding: unityToCssLength(18),
		compactWidth: unityToCssLength(380),
		borderWidth: `${unityToCssLength(28)} ${unityToCssLength(28)} ${unityToCssLength(40)} ${unityToCssLength(28)}`,
		borderSlice: "28 28 40 28 fill",
		disabledBorderWidth: unityToCssLength(16),
		disabledBorderSlice: "16 fill",
		primaryColor: "#efc949",
		secondaryColor: "#49b3ef",
		errorColor: "#ef6049",
		disabledColor: "#d7dbdf",
		primaryImage: schoolIdolStageButtonPrimaryImage,
		secondaryImage: schoolIdolStageButtonSecondaryImage,
		errorImage: schoolIdolStageButtonErrorImage,
		disabledImage: schoolIdolStageButtonDisabledImage,
	},
} as const;
