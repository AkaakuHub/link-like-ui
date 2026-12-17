import type { CSSObject } from "@mui/material/styles";
import { schoolIdolStageLearningFilterTokens } from "../schoolIdolStageLearningFilterTokens";
import { schoolIdolStageTokens } from "../schoolIdolStageTokens";
import { linkLikeTokens } from "../tokens";
import { frame, ink, paper, row, white } from "./common";
import { deckStyles } from "./deck";
import { quest } from "./quest";
import { stageHeader } from "./stageHeader";
import { stageInfo } from "./stageInfo";
import {
	menuIcons,
	menuTransform,
	stageEase,
	stageOffsets,
} from "./stageMotion";

const { button } = schoolIdolStageTokens;
const { outlineColor } = schoolIdolStageLearningFilterTokens.title;
const modes = {
	quest: ["#f36aa6", "#c44079"],
	daily: ["#f3a369", "#a2704d"],
	grade: ["#b26af3", "#7d3eb2"],
	learning: ["#75cfefff", "#3c8faa"],
	dream: ["#82cd82", "#45a349"],
	grandPrix: ["#69a5f3", "#4d7ab2"],
};
const panel: CSSObject = {
	position: "absolute",
	left: 11,
	width: 1058,
	backgroundColor: white,
	borderRadius: 32,
	border: `16px double ${paper}`,
	boxShadow: `0 6px 12px ${linkLikeTokens.color.alertBackground}`,
	padding: 39,
	textAlign: "center",
};
const label = {
	...row,
	backgroundColor: button.errorColor,
	borderRadius: 40,
	color: white,
	height: 48,
	fontSize: 28,
};
const stageStyle: CSSObject = {
	...quest,
	...stageInfo,
	...deckStyles,
	"& [data-surface]": { position: "absolute", inset: 0, isolation: "isolate" },
	"& [data-bridge]": {
		position: "absolute",
		inset: 0,
		backgroundRepeat: "no-repeat",
		backgroundPosition: "center",
		backgroundSize: "2048px 2048px",
		pointerEvents: "none",
	},
	"& [data-transition]": {
		...Object.fromEntries(
			Object.entries(stageOffsets).map(([mode, [x, y]]) => [
				`&[data-view=${mode}]`,
				{ transform: `translate(${x}px,${y}px)` },
			]),
		),
		...Object.fromEntries(
			Object.entries(stageOffsets).map(([mode, [x, y]]) => [
				`& [data-surface=${mode}]`,
				{ transform: `translate(${-x}px,${-y}px)` },
			]),
		),
		"& [data-bridge=quest]": { transform: "translate(610.2px,2048px)" },
		"& [data-bridge=daily]": { transform: "translate(-610px,-2048px)" },
		"& [data-bridge=dream]": { transform: "translate(-2048px,0)" },
		"& [data-surface=quest] [data-stage-bg]": {
			transform: "translate(-130.1px,-16px)",
		},

		"--slide-duration": "583.3333134651184",
		"--slide-ease": stageEase,
		...Object.fromEntries(
			Object.entries(stageOffsets).map(([mode, [x, y]]) => [
				`&[data-slide=${mode}]`,
				{ "--slide-x": String(x), "--slide-y": String(y) },
			]),
		),
		position: "absolute",
		inset: 0,
		isolation: "isolate",
	},

	backgroundColor: white,
	"& [data-stage-bg]": {
		position: "absolute",
		inset: 0,
		backgroundPosition: "center",
		backgroundRepeat: "no-repeat",
		backgroundSize: "2048px 2048px",
		zIndex: -2,
	},
	"& [data-stage-logo]": {
		...frame(72.5, -444, 920, 441),
		background:
			'url("/song-flow/top_background_title_top.png") center/contain no-repeat',
		transform: "rotateX(30deg)",
	},
	"& [data-stage-next]": {
		...frame(665, 1060, 431, 142),
		transform: "rotateX(30deg)",
		background:
			'url("/song-flow/top_background_text.png") center/contain no-repeat',
	},

	"& button[data-prep]": {
		position: "absolute",
		top: 993.5,
		height: 288,
		transform: "scaleY(1.088)",
		pointerEvents: "auto",
		fontSize: 80,
		color: white,
		paddingTop: 105,
		borderRadius: 20,
		"&::before": { content: '""', position: "absolute", top: 8 },
		"&[data-prep=training]": {
			left: 64.5,
			width: 478,
			paddingRight: 150,
			backgroundColor: "#f2b96b",
			boxShadow: "inset 10px -20px #bd8254",
			clipPath: "polygon(0 0,100% 0,100% 7%,60% 100%,0 100%)",
			"&::before": {
				left: 18,
				width: 452,
				height: 132,
				background: "url('/song-flow/training-art.png')",
				clipPath: "polygon(0 0,100% 0,80% 100%,0 100%)",
			},
		},
		"&[data-prep=formation]": {
			left: 434.5,
			width: 474,
			paddingLeft: 90,
			backgroundColor: "#f36aa6",
			boxShadow: "inset -10px -20px #c44079",
			clipPath: "polygon(33% 0,100% 0,100% 100%,0 100%,0 87%)",
			"&::before": {
				left: 92,
				width: 374,
				height: 134,
				background: "url('/song-flow/formation-art.png')",
				clipPath: "polygon(25% 0,100% 0,100% 100%,0 100%)",
			},
		},
	},
	...stageHeader,
	"& [data-modes]": {
		...frame(58.5, 486.5, 963, 947),
		top: "calc(50% - 473.5px)",
		transform: menuTransform,
		transformStyle: "preserve-3d",
		pointerEvents: "none",
		display: "grid",
		gap: 13,
	},
	"& button[data-mode]": {
		...menuIcons,
		pointerEvents: "auto",
		...Object.fromEntries(
			Object.entries(modes).map(([id, [face, shadow]]) => [
				`&[data-mode="${id}"]`,
				{ "--face": face, "--base": shadow },
			]),
		),
		position: "relative",
		width: 963,
		height: 147,
		color: white,
		backgroundColor: "var(--face)",
		borderRadius: 20,
		boxShadow: "inset 0 -17px var(--base)",
		fontSize: 76,
		textAlign: "left",
		padding: "0 0 17px 200px",
		letterSpacing: -3,
		"&::before": {
			content: '""',
			position: "absolute",
			left: 0,
			top: 0,
			width: 182,
			height: 147,
			borderRadius: "20px 0 0 20px",
			clipPath: "polygon(0 0,80% 0,100% 44%,77% 100%,0 100%)",
			background: `linear-gradient(${white} 130px,#b7cfd8 130px)`,
		},
		"&::after": {
			content: '""',
			position: "absolute",
			right: 28,
			top: 28,
			width: 8,
			height: 93,
			borderRadius: 8,
			background: white,
		},
		"&:disabled": {
			"--face": "#949494",
			"--base": "#5d5c5d",
			color: "#d8d8d8",
		},
		"& [data-lock]": {
			...row,
			position: "absolute",
			left: 126.5,
			top: 22.5,
			width: 816,
			height: 147,
			overflow: "hidden",
			background:
				"repeating-linear-gradient(-25deg,#ffd555 0 95px,#5d5c5d 95px 143px)",
			color: ink,
			fontSize: 52,
			letterSpacing: 8,
			"& span": { backgroundColor: "#ffd555", transform: "rotate(-25deg)" },
		},
	},
	"& [data-stage-panel]": {
		...panel,
		top: 311,
		height: 1400,
		display: "flex",
		flexDirection: "column",
		gap: 30,
		alignItems: "center",
		justifyContent: "center",
	},
	"& [data-stage-panel] h2": { margin: 0, fontSize: 52, color: outlineColor },
	"& [data-stage-panel] h3": { ...label, width: "100%", margin: 0 },
	"& button[data-action]": {
		...row,
		width: 272,
		height: 112,
		paddingBottom: 16,
		borderRadius: 28,
		backgroundColor: button.primaryColor,
		boxShadow: "inset 0 -16px #a2704d",
		color: white,
		fontSize: 36,
		position: "relative",
		WebkitTextStroke: `4px ${ink}`,
		paintOrder: "stroke fill",
		"&::before": {
			content: '""',
			position: "absolute",
			inset: "9px 9px 25px",
			border: `3px solid ${white}`,
			borderRadius: 18,
		},
		"&[data-action=next]": {
			backgroundColor: button.secondaryColor,
			boxShadow: "inset 0 -16px #3c8faa",
		},
		"&:disabled": {
			backgroundColor: button.disabledColor,
			boxShadow: "inset 0 -16px #949494",
		},
	},
	"& [data-choices]": {
		...row,
		flexDirection: "column",
		gap: 20,
		maxHeight: 1250,
		justifyContent: "flex-start",
		minHeight: 0,
		padding: 30,
		"& button[data-action]": {
			flexShrink: 0,
			width: 740,
			height: 200,
			fontSize: 40,
		},
	},
	"& [data-choices=daily] button": { width: 844, height: 222 },
	"& [data-choices=grade] button": { width: 585, height: 228 },
	"& [data-grid]": {
		display: "grid",
		gridTemplateColumns: "repeat(4,220px)",
		gap: 16,
		height: 675,
		width: 932,
		flexShrink: 0,
		alignContent: "start",
	},
	"& button[data-track]": {
		width: 220,
		height: 256,
		fontSize: 28,
		overflow: "hidden",
		borderRadius: 16,
		"&[aria-pressed=true]": {
			outline: `6px solid ${button.errorColor}`,
			outlineOffset: -6,
		},
		"& [data-jacket]": { width: 172, margin: "0 auto 10px", fontSize: 26 },
	},
	"& [data-song-info]": {
		...row,
		width: 980,
		gap: 30,
		justifyContent: "space-around",
		fontSize: 36,
		"& [data-jacket]": { width: 246 },
		"& section": { width: 630, display: "grid", gap: 18 },
	},
	"& [data-party]": {
		...row,
		gap: 16,
		width: 980,
		flexWrap: "wrap",
		"& button[data-action]": { width: 200 },
	},
};
export const stage: CSSObject = {
	"[data-song-flow] [data-screen=stage]": stageStyle,
};
