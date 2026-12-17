import type { CSSObject } from "@mui/material/styles";
import { rhythmGameOptionTokens } from "../rhythmGameOptionTokens";
import { linkLikeTokens } from "../tokens";

const { button } = rhythmGameOptionTokens;
const white = linkLikeTokens.color.white;
const outline = "#736e70";

const confirm = {
	clipPath:
		'path("M15 0H276Q286 0 289 10L307 70Q311 87 293 87H31Q20 87 17 77L1 19Q-3 0 15 0Z")',
	"&::before": {
		clipPath:
			'path("M15 4H276Q283 4 285 11L303 71Q305 83.25 293 83.25H31Q24 83.25 22 76L5.5 18Q2 4 15 4Z")',
	},
	"&::after": {
		clipPath:
			'path("M15 9H276Q280 9 281 13L298.5 72Q300 78.1 294 78.1H31Q27 78.1 26 75L10 17Q8 9 15 9Z")',
		background: `radial-gradient(ellipse 164px 54px at 154px -8.3px, #6dd9c6 99%, ${button.okColor} 101%)`,
	},
};

const cancel = {
	clipPath:
		'path("M15 0H270Q281 0 285 11L306 69Q312 87.3 292 87.3H36Q24 87.3 21 78L1 19Q-4 0 15 0Z")',
	"&::before": {
		clipPath:
			'path("M15 4H270Q278 4 281 13L302 71Q306 83.25 293 83.25H36Q28 83.25 25 76L6 18Q1 4 15 4Z")',
	},
	"&::after": {
		clipPath:
			'path("M15 9H270Q275 9 276 14L297 72Q299 78.3 293 78.3H36Q31 78.3 30 74L11 17Q8 9 15 9Z")',
		background:
			"radial-gradient(ellipse 164px 54px at 154px -8.3px, #f3ebe6 99%, #ece1d8 101%)",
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
		background: outline,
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
	"&.Mui-focusVisible": { backgroundColor: linkLikeTokens.color.primary },
	"&.Mui-disabled": { filter: "brightness(0.7019607722759247)" },
	"& .MuiTouchRipple-root": { display: "none" },
};
