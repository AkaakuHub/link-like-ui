import type { CSSObject } from "@mui/material/styles";
import { schoolIdolStageLearningFilterTokens } from "../schoolIdolStageLearningFilterTokens";
import { linkLikeTokens } from "../tokens";
import { frame, row, white } from "./common";

const outline = schoolIdolStageLearningFilterTokens.title.outlineColor;
const { color } = linkLikeTokens;
const tray: CSSObject = {
	...row,
	position: "absolute",
	top: 180,
	height: 116,
	borderRadius: 60,
	backgroundColor: white,
	boxShadow:
		"0 5px 15px rgb(0 0 0 / 26%),inset 0 0 0 12px white,inset 0 0 18px 12px rgb(0 0 0 / 8%)",
};
export const stageHeader: CSSObject = {
	"& [data-stage-title]": {
		...tray,
		left: -26,
		width: 447,
		fontSize: 42,
		color: white,
		WebkitTextStroke: `6px ${outline}`,
		paintOrder: "stroke fill",
		zIndex: 3,
		pointerEvents: "none",
	},
	"& [data-points]": {
		...tray,
		right: -26,
		width: 429,
		zIndex: 3,
		fontSize: 30,
		pointerEvents: "none",
		"& i": {
			...frame(57, 20, 40, 30),
			background: "url('/song-flow/stage-icons.png') -612px -24px",
		},
		"& span": {
			...frame(110, 20, 220, 30),
			whiteSpace: "nowrap",
			fontSize: 22,
		},
		"& b": {
			...frame(56, 72, 280, 16),
			borderRadius: 10,
			backgroundColor: color.primary,
		},
		"& em": {
			...row,
			...frame(345, 28, 54, 60),
			background: "#efc949",
			boxShadow: "inset 0 -6px #a2704d",
			color: white,
			fontSize: 40,
			borderRadius: "50%",
			fontStyle: "normal",
			paddingBottom: 6,
		},
	},
	"& [data-status]": {
		...frame(0, 0, 1080, 160),
		boxShadow: "0 4px 12px rgb(0 0 0 / 16%)",
		backgroundColor: white,
		zIndex: 4,
		color: color.text,
		fontFamily: '"Noto Sans JP",sans-serif',
		fontWeight: 500,
		"& time": frame(39, 31, 111, 33),
		"& [data-profile]": {
			...frame(263.5, 31, 553, 113),
			...row,
			borderRadius: 24,
			background: white,
			boxShadow: "0 2px 12px rgb(0 0 0 / 15%)",
		},
		"& [data-profile] strong": {
			...row,
			...frame(-30.5, -8.5, 190, 130),
			color: white,
			background: `linear-gradient(135deg,${color.primary},${outline})`,
			flexDirection: "column",
			borderRadius: 24,
			fontSize: 25,
		},
		"& [data-profile] b": { fontSize: 56 },
		"& [data-user-name]": { ...frame(190, 23, 244, 67), ...row, fontSize: 36 },
		"& [data-jewel]": {
			...frame(837.5, 31, 209, 40),
			textAlign: "right",
			borderLeft: `12px double ${color.primary}`,
		},
	},
};
