import type { CSSObject } from "@mui/material/styles";
import { schoolIdolStageLearningFilterTokens } from "../schoolIdolStageLearningFilterTokens";
import { frame, ink, row, white } from "./common";

const memberColors = schoolIdolStageLearningFilterTokens.grid.memberColors;
export const deckStyles: CSSObject = {
	"& article[data-standby]": {
		top: 238,
		bottom: 238,
		height: "auto",
		padding: 0,
		display: "block",
		overflowY: "auto",
		overflowX: "hidden",
	},
	"& [data-standby] [data-hall]": {
		...frame(23, 21, 980, 464),
		backgroundPosition: "center",
	},
	"& [data-standby] [data-song-info]": { height: 464 },
	"& [data-deck-name]": {
		...row,
		backgroundColor: ink,
		color: white,
		borderRadius: 40,
		width: 480,
		height: 56,
		fontSize: 32,
	},
	"& [data-deck-header]": {
		...row,
		...frame(0, 500, 1026, 100),
		justifyContent: "space-between",
		paddingInline: 28,
	},
	"& [data-deck]": {
		display: "grid",
		gridTemplateColumns: "repeat(3,262px)",
		gap: "20px 24px",
		...frame(96, 644, 834, 820),
	},
	"& button[data-member]": {
		...Object.fromEntries(
			Object.entries(memberColors).map(([id, color]) => [
				`&[data-member="${id}"]`,
				{ "--member": color },
			]),
		),
		flexShrink: 0,
		position: "relative",
		width: 262,
		height: 400,
		background: "var(--member)",
		borderRadius: 22,
		color: white,
		"& [data-portrait]": frame(-45, -42, 200, 288),
		"& strong": {
			...frame(12, -5.5, 245, 39),
			fontSize: 24,
			textAlign: "right",
			WebkitTextStroke: "5px var(--member)",
			paintOrder: "stroke fill",
		},
		"& [data-main]": { ...frame(104, 36, 148, 201), borderRadius: 8 },
		"& small": {
			...frame(73, 168, 32, 72),
			writingMode: "vertical-rl",
			fontSize: 18,
		},
		"& [data-side-slots]": {
			...frame(28, 244, 224, 146),
			display: "flex",
			gap: 4,
			"& span": {
				...row,
				width: 110,
				background: `repeating-linear-gradient(135deg,${ink} 0 3px,color-mix(in srgb,${ink} 86%,${white}) 3px 6px)`,
				borderRadius: 8,
			},
		},
		"&[aria-pressed=true]": { outline: `6px solid ${ink}` },
	},
	"& [data-standby-actions]": {
		...row,
		position: "absolute",
		top: "max(1500px, 100% - 170px)",
		width: "100%",
		height: 170,
		background: white,
		justifyContent: "space-evenly",
		borderTop: `6px dashed ${ink}`,
	},
	"& [data-standby-actions] button[data-action]:not(:last-child)": {
		width: 224,
		height: 56,
		fontSize: 24,
		padding: 0,
		borderRadius: 28,
		boxShadow: "none",
		"&::before": { display: "none" },
	},
	"& [data-standby-actions] button:last-child": {
		width: 304,
		height: 112,
		fontSize: 40,
	},
	"& [data-card-options]": {
		...row,
		gap: 32,
		"& img": { width: 148, height: 201 },
	},
};
