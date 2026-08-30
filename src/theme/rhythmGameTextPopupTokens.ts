export const rhythmGameTextPopupTokens = {
	popup: {
		width: 820,
		minimumHeight: 488,
		borderRadius: 32,
		background: "#ececef",
		shadow: "0 0 19.5px rgb(0 0 0 / 100%)",
	},
	close: {
		left: 767,
		top: 20,
		size: 33,
	},
	layout: {
		paddingTop: 50,
		bodyMinimumHeight: 310,
		footerHeight: 128,
	},
	title: {
		height: 60,
		fontSize: 40,
		lineLeft: 50,
		lineTop: 57,
		lineWidth: 720,
		lineHeight: 3,
	},
	text: {
		minimumHeight: 218,
		fontSize: 26,
	},
	button: {
		width: 308,
		height: 88,
		gap: 52,
		typeAFontSize: 36,
		typeBFontSize: 30,
	},
} as const;
