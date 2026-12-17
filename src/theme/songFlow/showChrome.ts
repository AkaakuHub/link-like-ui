import type { CSSObject } from "@mui/material/styles";
import { cream, frame, ink, row, white } from "./common";
import { mission } from "./mission";
import { actionPatterns, footerPatterns } from "./patterns";

export const icon = (name: string) =>
	`url("/song-flow/ui_sc2_${name}.png") center / contain no-repeat`;
const capsule = {
	...row,
	borderRadius: 80,
	backgroundColor: ink,
	color: white,
	fontSize: 26,
};
const diagonal: CSSObject = {
	...row,
	position: "absolute",
	color: ink,
	fontSize: 19.17,
	"& > span": { position: "relative", zIndex: 1 },
};
export const showChrome: CSSObject = {
	"& [data-toolbar]": {
		position: "absolute",
		inset: "0 0 auto",
		height: 0,
		"& [data-rank]": {
			...capsule,
			...frame(36.4, 26.2, 150, 150),
			boxShadow: "inset 0 0 0 4px #68dafd",
			flexDirection: "column",
			fontSize: 18,
			border: `5px solid ${white}`,
			background: "linear-gradient(90deg,#68dafd,#928cff)",
			zIndex: 1,
			"& b": { fontSize: 56 },
		},
		"& [data-user]": {
			...capsule,
			...frame(137.6, 59.51, 358.75, 60.58),
			"& i": { ...frame(48, 6, 48, 48), background: icon("ic_user") },
		},
		"& button[data-filter]": {
			...frame(513, 65, 52, 52),
			left: "calc(100% - 1407.0px)",
			borderRadius: "50%",
			background: icon("ic_filter"),
			backgroundColor: cream,
		},
		"& select": {
			...frame(583.5, 64, 195, 52),
			left: "calc(100% - 1336.5px)",
			backgroundColor: cream,
			color: ink,
			borderRadius: 50,
			fontSize: 25,
			textAlign: "center",
		},
		"& [data-rating]": {
			...capsule,
			...frame(802.3, 64.89, 200, 49.8),
			left: "calc(100% - 1117.7px)",
			"& i": { ...frame(-16, -6, 60, 60), background: icon("ic_rate") },
		},
		"& [data-pp]": {
			...capsule,
			...frame(1047.4, 64.89, 348.77, 49.8),
			left: "calc(100% - 872.5999999999999px)",
			"& i": { ...frame(-16, -6, 60, 60), background: icon("ic_play_pt") },
		},
		"& [data-jewels]": {
			...capsule,
			...frame(1451.77, 65.3, 257.53, 50),
			left: "calc(100% - 468.23px)",
		},
		"& button[data-home]": {
			...frame(1760, 30, 120, 120),
			left: "auto",
			right: 40,
			borderRadius: "50%",
			border: `4px solid ${ink}`,
			backgroundColor: cream,
			...row,
			"& i": { width: 46, height: 66, background: icon("ic_home") },
		},
	},
	"& [data-side]": {
		position: "absolute",
		right: 13,
		top: 185,
		display: "grid",
		gap: 20,
		"& button": mission,
	},
	"& [data-footer]": {
		...frame(701, 920, 758, 180),
		left: "calc(50% - 259px)",
		top: "calc(100% - 160px)",
		"& button": {
			...diagonal,
			...footerPatterns,
			top: 74.375,
			width: 244.17,
			height: 83.65,
			"&::before": {
				content: '""',
				...frame(92.085, -44.675, 60, 60),
				zIndex: 1,
			},
			"& span": { paddingTop: 14 },
		},
		...Object.fromEntries(
			(["event", "training", "formation"] as const).map((name, i) => [
				`& button[data-link=${name}]`,
				{
					left: [12.405, 256.815, 507.915][i],
					"&::before": { background: icon(`ic_footer_button_${name}`) },
				},
			]),
		),
	},
	"& button[data-ok]": {
		...diagonal,
		...actionPatterns,
		...frame(1466.72, 938.5, 393, 143),
		left: "calc(50% + 506.72px)",
		top: "calc(100% - 141.5px)",
		fontSize: 50.2,
		color: white,
		"& span": {
			WebkitTextStroke: `8px ${ink}`,
			paintOrder: "stroke fill",
			paddingRight: 28.22,
		},
		"&::after": {
			content: '""',
			...frame(252.045, 11.845, 119.31, 119.31),
			zIndex: 1,
			background: icon("ic_footer_button_live"),
		},
	},
};
