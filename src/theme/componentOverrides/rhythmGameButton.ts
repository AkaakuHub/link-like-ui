import type { CSSObject } from "@mui/material/styles";
import { rhythmGameOptionTokens } from "../rhythmGameOptionTokens";
import { linkLikeTokens } from "../tokens";

const { button } = rhythmGameOptionTokens;
const white = linkLikeTokens.color.white;
const outline = "#736e70";

const confirm = {
	"--rim": `linear-gradient(${outline} 86px,#736d70db 86px 87px,#74707040 87px)`,
	clipPath:
		'path("M15 0H276Q286 0 289 10L307 70Q311 88 293 88H31Q20 88 17 77L1 19Q-3 0 15 0Z")',
	"&::before": {
		backgroundImage: `linear-gradient(${white} 82px,#ebebeb 82px 83px,#969294 83px)`,
		clipPath:
			'path("M15 4H276Q283 4 285 11L303 71Q305 84 293 84H31Q24 84 22 76L5.5 18Q2 4 15 4Z")',
	},
	"&::after": {
		clipPath:
			'path("M15 9H276Q280 9 281 13L298.5 72Q300 79 294 79H31Q27 79 26 75L10 17Q8 9 15 9Z")',
		background: `linear-gradient(transparent 77px,#3eccb3 77px 78px,#c7f0e9 78px),radial-gradient(ellipse 164px 54px at 154px -8.3px, #6dd9c6 99%, ${button.okColor} 101%)`,
	},
};

const cancel = {
	"--rim": `linear-gradient(${outline} 87px,#746d704b 87px)`,
	clipPath:
		'path("M15 0H270Q281 0 285 11L306 69Q312 88 292 88H36Q24 88 21 78L1 19Q-4 0 15 0Z")',
	"&::before": {
		backgroundImage: `linear-gradient(${white} 83px,#9c999a 83px)`,
		clipPath:
			'path("M15 4H270Q278 4 281 13L302 71Q306 84 293 84H36Q28 84 25 76L6 18Q1 4 15 4Z")',
	},
	"&::after": {
		clipPath:
			'path("M15 9H270Q275 9 276 14L297 72Q299 79 293 79H36Q31 79 30 74L11 17Q8 9 15 9Z")',
		background:
			"linear-gradient(transparent 78px,#f9f6f4 78px),radial-gradient(ellipse 164px 54px at 154px -8.3px, #f3ebe6 99%, #ece1d8 101%)",
	},
};

export const rhythmGameButtonStyle: CSSObject = {
	...confirm,
	width: button.width,
	minWidth: button.width,
	height: button.height,
	fontSize: button.fontSize,
	fontFamily: '"Noto Sans JP", sans-serif',
	fontWeight: 500,
	justifyContent: "center",
	alignItems: "center",
	padding: 0,
	textAlign: "center",
	lineHeight: 1,
	transition: `transform ${button.transitionDuration}s linear`,
	"&, &:hover, &.Mui-disabled": {
		background: "var(--rim)",
		color: white,
		boxShadow: "none",
	},
	"&::before, &::after": {
		content: '""',
		position: "absolute",
		inset: 0,
		zIndex: -1,
		border: 0,
		borderImage: "none",
		backgroundColor: white,
		filter: "none",
	},
	"&.MuiButton-colorInherit": cancel,
	"&:active": { transform: `scale(${button.pressedScale})` },
	"&.Mui-focusVisible": { background: linkLikeTokens.color.primary },
	"&.Mui-disabled": { filter: "brightness(0.7019607722759247)" },
	"& .MuiTouchRipple-root": { display: "none" },
};
