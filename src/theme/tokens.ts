import { unityToCssPixels } from "./scale";

const px = (unityPixels: number) => `${unityToCssPixels(unityPixels)}px`;

export const linkLikeTokens = {
	color: {
		primary: "#7bb3fd",
		text: "#5e6c75",
		inputText: "#5e6d75",
		content: "#f7f8f8",
		divider: "#e7e9ea",
		disabledText: "#d7dbde",
		disabledBackground: "#9cacb4",
		selectionOff: "#d0dfe8",
		scrollbar: "#bfc5c8",
		white: "#ffffff",
	},
	gradient: {
		header:
			"linear-gradient(90deg, #6bd4fc 0%, #6ecefd 10%, #73c5fd 25%, #7bb3fd 50%, #83a2fd 75%, #9ba7fd 90%, #a4aaff 100%)",
		positiveButton:
			"linear-gradient(90deg, #6bd4fc 0%, #6dcdfc 10%, #72c5fd 25%, #7ab1fc 50%, #84a1fd 75%, #8a98fd 90%, #8c94fe 100%)",
		selection:
			"linear-gradient(90deg, rgb(102 218 251) 10%, rgb(109 208 253) 25%, rgb(118 191 254) 50%, rgb(136 159 255) 75%, rgb(142 142 255) 90%)",
		tabIndicator: "linear-gradient(90deg, #63deff, #79b2ff)",
		sliderFill: `linear-gradient(90deg, #61dfff 0, #61dfff ${px(4)}, #64defd ${px(4)}, #64defd ${px(7)}, #928aff calc(100% - ${px(7)}), #9486ff calc(100% - ${px(6)}), #9486ff 100%)`,
		sliderRail: `linear-gradient(90deg, #efefef 0, #efefef ${px(4)}, #eff1f8 ${px(4)}, #eff1f8 ${px(7)}, #eff1f8 calc(100% - ${px(7)}), #f1f1fe calc(100% - ${px(6)}), #f1f1fe 100%)`,
	},
	interaction: {
		highlightBrightness: 245 / 255,
		pressedBrightness: 200 / 255,
		disabledOpacity: 128 / 255,
		fadeDurationMs: 100,
	},
	selection: {
		markClipPath:
			"polygon(65.217% 36.957%, 69.565% 43.478%, 45.652% 67.391%, 30.435% 52.174%, 34.783% 45.652%, 45.652% 56.522%, 60.87% 39.13%)",
	},
	typography: {
		pageTitle: px(46),
		popupTitle: px(44),
		listTitle: px(42),
		tab: px(40),
		body: px(36),
		itemTitle: px(30),
		compactTab: px(26),
		supporting: px(24),
	},
	popup: {
		width: px(1008),
		viewportGap: px(72),
		titleWidth: px(896),
		titleHeight: px(100),
		contentWidth: px(940),
		contentMaxHeight: px(1248),
		footerWidth: px(1080),
		footerHeight: px(238),
		buttonWidth: px(428),
		buttonHeight: px(158),
		buttonVisibleInset: px(19),
		buttonVisibleRadius: px(30),
		buttonShadowExtent: px(19),
		buttonShadowOpacity: 11 / 255,
		headerRadius: px(88),
		titleFontSize: px(44),
		bodyFontSize: px(36),
		scrollbarWidth: px(8),
	},
	input: {
		width: px(703.0089111328125),
		height: px(110.51589965820312),
		radius: "50%",
		spriteBorder: px(68),
		fontSize: px(40),
		horizontalPadding: px(10),
		placeholder: "rgb(156 172 180 / 50%)",
	},
	tab: {
		width: px(478),
		height: px(120),
		fontSize: px(40),
		indicatorHeight: px((6 / 140) * 120),
		dividerWidth: px(1),
	},
	slider: {
		width: px(400),
		trackHeight: px(12),
		thumbWidth: px(76),
		thumbHeight: px(64),
		thumbCoreWidth: px(50),
		thumbCoreHeight: px((49 * 64) / 76),
		thumbShadowExtent: px(13),
		thumbShadowOpacity: 16 / 255,
		labelWidth: px(212),
		labelHeight: px(64),
		valueWidth: px(104),
		valueHeight: px(80),
		labelFontSize: px(30),
		valueFontSize: px(36),
	},
	radio: {
		size: px(60),
		fontSize: px(36),
		labelGap: px(36),
	},
	checkbox: {
		size: px(46),
		fontSize: px(35),
		labelGap: px(18),
	},
	dropdown: {
		width: px(220),
		height: px(60),
		radius: px(40),
		fontSize: px(32),
		arrowButtonSize: px(46),
		arrowSize: px(20),
		menuWidth: px(320),
		menuMaxHeight: px(1240),
		menuRadius: px(14),
		menuItemHeight: px(62),
		menuItemFontSize: px(36),
	},
	loading: {
		size: px(218),
	},
} as const;

export type LinkLikeTokens = typeof linkLikeTokens;
