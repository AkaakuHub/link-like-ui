import type { CSSObject } from "@mui/material/styles";
import { frame, ink, row, white } from "./common";

const label: CSSObject = {
	...row,
	borderRadius: "0 20px 20px 0",
	height: 40,
	width: 290,
	backgroundColor: "#ea7424",
	color: white,
	fontSize: 26,
};
export const stageInfo: CSSObject = {
	"& [data-effects]": {
		...row,
		justifyContent: "flex-start",
		gap: 10,
		"& strong": label,
	},
	"& [data-stage-body] [data-effects]": frame(39, 547, 640, 48),
	"& [data-standby] [data-effects]": {
		...frame(23, 305, 980, 52),
		backgroundColor: "rgb(0 0 0 / 50%)",
	},
	"& [data-stage-body]": {
		...frame(11, 294, 1058, 1578),
		top: "calc(50% - 666px)",
		display: "flex",
		flexDirection: "column",
		padding: 39,
		borderRadius: 32,
		boxShadow: `0 0 20px ${ink}`,
		border: "solid 10px rgb(255 255 255 / 72%)",
		backgroundClip: "padding-box",
		backgroundColor: "rgb(255 255 255 / 90%)",
		backdropFilter: "blur(10px)",
	},
	"& [data-stage-body] [data-hall]": {
		margin: -10,
		borderRadius: "24px 24px 0 0",
		borderBottom: `6px dashed ${ink}`,
	},
	"& [data-goal]": {
		...frame(39, 607, 600, 236),
		"& strong": label,
		"& p": {
			backgroundColor: ink,
			color: white,
			fontSize: 26,
			padding: 18,
			height: 180,
			borderRadius: 8,
			margin: "10px 0 0",
		},
	},
	"& [data-assignment]": {
		...frame(739, 551, 280, 298),
		textAlign: "center",
		"& strong": { ...label, width: 280, borderRadius: "20px 0 0 20px" },
		"& [data-jacket]": {
			width: 214,
			height: 214,
			margin: "16px auto 0",
			fontSize: 36,
		},
		"& span": { fontSize: 24 },
	},
	"& [data-stage-body] footer": {
		...row,
		marginTop: "auto",
		justifyContent: "space-between",
		height: 307,
		paddingInline: 26,
		borderTop: `6px dashed ${ink}`,
	},
	"& [data-stage-body] footer>div": {
		...row,
		flexDirection: "column",
		gap: 18,
		textAlign: "center",
		fontSize: 28,
	},
	"& [data-friend]": {
		...row,
		width: 880,
		height: 210,
		borderRadius: 20,
		backgroundColor: white,
		border: `5px solid ${ink}`,
		fontSize: 32,
		gap: 52,
		"& img": { width: 130, height: 178 },
		"&[aria-pressed=true]": {
			borderColor: "#49b3ef",
			backgroundColor: "#dff3ff",
		},
	},
};
