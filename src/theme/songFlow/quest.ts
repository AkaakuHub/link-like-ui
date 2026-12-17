import type { CSSObject } from "@mui/material/styles";
import { schoolIdolStageLearningFilterTokens } from "../schoolIdolStageLearningFilterTokens";
import { frame, ink, row, white } from "./common";
import { areaTransform } from "./stageMotion";
import { winterTicket } from "./winterTicket";

const edge = schoolIdolStageLearningFilterTokens.title.outlineColor;
const blue = "#75cfef";
const frost = "#dff3ff";
export const quest: CSSObject = {
	"& [data-map]": {
		position: "absolute",
		inset: 0,
		overflowX: "hidden",
		overflowY: "auto",
		scrollbarWidth: "none",
		overscrollBehavior: "contain",
		backgroundColor: frost,
		zIndex: -1,
	},
	"& [data-terrain]": { position: "relative", width: 1080, height: 3163 },
	"& [data-map-layer]": { position: "absolute", pointerEvents: "none" },
	"& [data-way]": {
		position: "absolute",
		width: 30,
		height: 26,
		transform: "translate(-50%,-50%)",
		background:
			"url('/song-flow/image_quest_live_stage_way_0004.png') center/contain no-repeat",
	},
	"& button[data-node]": {
		...row,
		position: "absolute",
		transform: "translate(-50%,-50%)",
		width: 140,
		height: 108,
		fontSize: 40,
		color: white,
		WebkitTextStroke: `5px ${edge}`,
		paintOrder: "stroke fill",
		paddingBottom: 12,
		borderRadius: "50%",
		background: `radial-gradient(ellipse at 50% 42%,${blue} 0 48%,${frost} 50% 61%,${blue} 63% 68%,${edge} 71%)`,
		"& small": { position: "absolute", top: 2, fontSize: 18 },
		"& span": {
			position: "absolute",
			top: 104,
			color: ink,
			WebkitTextStroke: `5px ${white}`,
			fontSize: 30,
			whiteSpace: "nowrap",
		},
	},
	"& [data-quest-title]": {
		...frame(4.9, 0, 746, 162),
		top: "calc(50% - 573px)",
		background:
			"url('/song-flow/top_quest_title_logo.png') center/contain no-repeat",
	},
	"& [data-quest-next]": {
		...frame(87.9, 0, 360, 120),
		top: "calc(50% + 638px)",
		background:
			"url('/song-flow/top_background_text_02.png') center/contain no-repeat",
	},
	"& [data-areas]::before": {
		content: '""',
		...frame(-110.3, -26, 230, 153),
		top: "calc(50% - 464.6px)",
		background:
			"url('/song-flow/image_quest_live_area_select_0004.png') center/contain no-repeat",
	},
	"& [data-areas]": {
		...frame(177.6, 0, 763.4, 1355.1),
		top: "calc(50% - 446.775px)",
		touchAction: "none",
		userSelect: "none",
		transformOrigin: "50% 25%",
		transform: areaTransform,
	},
	"& [data-area-cell]": {
		position: "absolute",
		width: 656,
		height: 216,
		left: 53.67,
		transform: "translateY(-50%)",
	},
	"& button[data-area]": {
		...winterTicket,
		transformOrigin: "0 0",
		transform: "scale(1.12136752,0.939130435)",
	},
	"& [data-hall]": {
		...row,
		width: 980,
		height: 474,
		flexShrink: 0,
		backgroundPosition: "center",
		backgroundSize: "100% 100%",
		alignItems: "end",
		justifyContent: "space-between",
		padding: 30,
		color: white,
		WebkitTextStroke: `5px ${ink}`,
		paintOrder: "stroke fill",
		fontSize: 40,
	},
};
