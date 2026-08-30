export const rhythmGamePauseTokens = {
	select: {
		width: 1024,
		height: 480,
		titleTop: 34,
		lineTop: 106,
		buttonTop: 202,
		buttonLeft: [50, 358, 666],
	},
	backConfirmation: {
		width: 820,
		height: 600,
		bodyTop: 188,
	},
	autoConfirmation: {
		width: 820,
		height: 532,
		titleTop: 42,
		lineTop: 110,
		bodyTop: 236,
	},
	background: {
		color: "#ececef",
		lineColor: "#9b91ae",
		borderRadius: 32,
		shadow: "0 0 12px 3px rgba(0, 0, 0, 0.301961)",
	},
	title: {
		width: 200,
		height: 64,
		fontSize: 40,
	},
	line: {
		width: 720,
		height: 3,
	},
	body: {
		width: 720,
		height: 110,
		fontSize: 26,
	},
	actions: {
		footerBottom: -2.10028076171875,
		footerHeight: 168,
		buttonBottom: 40,
		buttonLeft: [81.21682739257812, 430.4270477294922],
	},
	button: {
		width: 308,
		height: 88,
		fontSize: 30,
		pressedScale: 0.8999999761581421,
		transitionDuration: 0.10000000149011612,
	},
	animation: {
		initialScale: 0.2,
		fadeOpenSeconds: 0.10000000149011612,
		fadeCloseSeconds: 0.15000000596046448,
		scaleOpenSeconds: 0.20000000298023224,
		scaleCloseSeconds: 0.15000000596046448,
	},
} as const;
