import type { CSSObject } from "@mui/material/styles";
import { musicSelectMissionTokens } from "../musicSelectMissionTokens";
import { linkLikeTokens } from "../tokens";

export const ink = musicSelectMissionTokens.colors.selectedText;
export const white = linkLikeTokens.color.white;
export const paper = musicSelectMissionTokens.colors.body;
export const accent = musicSelectMissionTokens.colors.active;
export const cream = "#ece1d8";
export const frame = (
	left: number,
	top: number,
	width: number,
	height: number,
): CSSObject => ({ position: "absolute", left, top, width, height });
export const row: CSSObject = {
	display: "flex",
	alignItems: "center",
	justifyContent: "center",
};
export const flowStyles: CSSObject = {
	"[data-song-flow]": {
		border: 0,
		padding: 0,
		background: "transparent",
		margin: "auto",
		maxWidth: "100vw",
		maxHeight: "100dvh",
		overflow: "hidden",
		color: ink,
		"& > .MuiBottomNavigation-root": {
			position: "absolute",
			bottom: 0,
			left: 0,
			zIndex: 4,
		},
		"&::backdrop": { background: linkLikeTokens.color.alertBackground },
		"& [data-screen]": {
			position: "relative",
			overflow: "hidden",
			isolation: "isolate",
			fontSize: 30,
			fontWeight: 700,
			lineHeight: 1.15,
		},
		'& [data-screen="show"]': {
			width: "max(1920px, calc(1080px * tan(atan2(100vw,100dvh))))",
			height: 1080,
			"--show-scale": "tan(atan2(min(100vw,177.7777778dvh),1920px))",
			zoom: "var(--show-scale)",
		},
		'& [data-screen="stage"]': {
			width: 1080,
			height: "max(1920px,calc(1080px * tan(atan2(100dvh,100vw))))",
			zoom: "tan(atan2(min(100vw,56.25dvh),1080px))",
			fontFamily: '"Rodin Pro EB", sans-serif',
			fontWeight: 800,
		},
		"& button:not(.MuiButtonBase-root), & select": {
			font: "inherit",
			color: "inherit",
			appearance: "none",
			cursor: "pointer",
			border: 0,
			padding: 0,
			background: "transparent",
		},
		"& button:disabled": { cursor: "default" },
		"& button:enabled:not(.MuiButtonBase-root):active": { scale: "0.9" },
		"& :focus-visible": {
			outline: "5px solid currentColor",
			outlineOffset: -6,
		},
		"& [data-jacket]": {
			...row,
			aspectRatio: "1",
			fontSize: 40,
			overflow: "hidden",
			textAlign: "center",
			backgroundColor: paper,
			color: ink,
			border: `5px solid ${white}`,
			overflowWrap: "anywhere",
			"& img": { width: "100%", height: "100%", objectFit: "cover" },
		},
		"& [data-popup]": {
			...row,
			position: "absolute",
			inset: 0,
			zIndex: 5,
			background: linkLikeTokens.color.alertBackground,
		},
		"& [data-popup] article": {
			width: 820,
			padding: 40,
			borderRadius: 32,
			backgroundColor: paper,
			textAlign: "center",
			display: "grid",
			gap: 40,
		},
		"& [data-popup] footer": { ...row, gap: 42 },
		"& [data-popup] strong": {
			fontSize: 40,
			borderBottom: `3px solid ${musicSelectMissionTokens.colors.paper}`,
			paddingBottom: 30,
		},
		"& [data-popup] button[aria-pressed=true]": { color: accent },
		"& [data-popup] label": {
			...row,
			gap: 30,
			"& input": { width: 40, height: 40, accentColor: accent },
		},
		"& [data-controls]": { ...row, gap: 20 },
		"& [data-scroll]": {
			overflowY: "auto",
			overscrollBehavior: "contain",
			scrollbarWidth: "thin",
		},
	},
};
