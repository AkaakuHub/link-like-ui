import type { CSSObject } from "@mui/material/styles";
import { cardChange } from "./cardChange";
import { accent, frame, ink, row, white } from "./common";
import { patterns } from "./patterns";
import { prepareActions } from "./prepareActions";
import { prepareFrame } from "./prepareFrame";
import { prepareStatus } from "./prepareStatus";

const bold = { fontFamily: '"Rodin Pro B", sans-serif', fontWeight: 700 };
export const prepare: CSSObject = {
	"&[data-prepare]": {
		...prepareStatus,
		...prepareFrame,
		...prepareActions,
		...cardChange,
		"& [data-track]": {
			...frame(180, 58, 580, 65),
			...row,
			...bold,
			background: "#342d2fe6",
			borderRadius: 40,
			color: white,
			paddingLeft: 215,
			justifyContent: "flex-start",
			overflow: "hidden",
			whiteSpace: "nowrap",
			"& span": {
				...frame(0, 0, 150, 65),
				...row,
				fontSize: 20,
				borderRadius: 40,
				background: "var(--level)",
			},
		},
		"& [data-lineup]": {
			position: "absolute",
			width: 1920,
			height: 590,
			left: "calc(50% - 960px)",
			top: "calc(50% - 360px)",
		},
		"& [data-deck-name]": {
			...frame(125.2, 43, 680, 65),
			paddingLeft: 25,
			textAlign: "left",
			border: 0,
			color: ink,
			...bold,
			fontSize: 26,
			background: "#e3e1e8",
			borderRadius: 32.5,
			...row,
		},
		"& [data-friend-title]": {
			...frame(216.5, -38.5, 544, 77),
			...bold,
			fontSize: 26,
			...row,
			color: white,
			background: ink,
			borderRadius: 40,
		},
		"& [data-lineup-cards]": {
			...frame(125, 100, 1670, 460),
			...row,
			gap: 10,
			"& button": {
				width: 270,
				height: 371.25,
				position: "relative",
				...bold,
				fontSize: 18,
				color: white,
			},
			"& img": {
				display: "block",
				width: "100%",
				height: "100%",
				objectFit: "cover",
			},
			"& [aria-pressed=true]": { outline: `6px solid ${accent}` },
		},
		"& [data-deck-tabs]": {
			...frame(524.2, 551.05, 877.4, 80),
			...row,
			gap: 8.6,
			"& button": {
				position: "relative",
				width: 80,
				height: 80,
				background: ink,
				borderRadius: 40,
				fontSize: 24,
				"&::before": {
					content: '""',
					position: "absolute",
					inset: 4,
					borderRadius: 36,
					background: white,
				},
			},
			"& [data-gloss]": {
				...patterns(
					[-57.325, -20.5, 184.65, 54.89],
					[-66.81, -75.21, 157.62, 157.62],
					76,
				),
				inset: 8,
				borderRadius: 32,
				background: "#ecd9d8",
			},
			"& [aria-pressed=true] [data-gloss]": { background: accent },
			"& span": { position: "relative", color: ink },
		},
		"& button[data-ok]": {
			left: "auto",
			right: 67,
			bottom: 0,
			top: "auto",
			width: 379,
			fontFamily: '"Rodin Pro EB", sans-serif',
			fontWeight: 800,
			fontSize: 50,
			color: ink,
			"& [data-shell], & [data-gloss]": {
				width: 393,
				transformOrigin: "left",
				transform: "scaleX(0.96437659)",
			},
			"& [data-gloss]": { width: 373 },
			"& span": { WebkitTextStroke: "8px white" },
			"&::after": { ...frame(233.9, 11.5, 120, 120) },
		},
	},
};
