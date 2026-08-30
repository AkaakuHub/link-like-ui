import { unityToCssLength } from "./scale";
import { soundMuteOffImage, soundMuteOnImage } from "./soundSettingsImages";

const px = (unityPixels: number) => unityToCssLength(unityPixels);

export const soundSettingsTokens = {
	dialog: {
		width: px(1002),
		height: px(1160),
	},
	title: {
		top: px(38),
		left: px(22),
		width: px(958),
		height: px(64),
		fontSize: px(46),
	},
	master: {
		top: px(180),
		left: px(64),
		width: px(874),
		height: px(64),
	},
	tabs: {
		top: px(300),
		left: px(51),
		width: px(900),
		height: px(82),
		stationFontSize: px(17.950000762939453),
		withMeetsFontSize: px(20),
		systemSelectedFontSize: px(24),
	},
	view: {
		top: px(356),
		left: px(51),
		width: px(900),
		height: px(524),
		background: "rgb(247 248 248)",
	},
	settings: {
		top: px(396),
		left: px(81),
		width: px(840),
		height: px(454),
		rowWidth: px(880),
		rowHeight: px(90),
	},
	row: {
		titleLeft: 0,
		titleWidth: px(212),
		titleHeight: px(64),
		titleFontSize: px(30),
		muteLeft: px(212),
		muteRootWidth: px(64),
		muteRootHeight: px(88),
		muteImageSize: px(64),
		muteOffImage: soundMuteOffImage,
		muteOnImage: soundMuteOnImage,
		sliderLeft: px(320),
		sliderWidth: px(400),
		valueLeft: px(768),
		valueWidth: px(104),
		valueHeight: px(80),
		valueFontSize: px(36),
	},
	footer: {
		left: px(22),
		bottom: 0,
		width: px(958),
		height: px(320),
		bottomPadding: px(10),
		buttonGap: px(21),
	},
} as const;
