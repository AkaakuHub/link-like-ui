import type { CSSObject } from "@mui/material/styles";
import { rhythmGameDeckDetailParamImages as icons } from "../rhythmGameDeckDetailImages";
import { frame, ink, row, white } from "./common";
export const prepareStatus: CSSObject = {
	"& [data-prepare-status]": {
		position: "absolute",
		width: 1920,
		height: 198,
		left: "calc(50% - 960px)",
		bottom: 0,
		fontFamily: '"Rodin Pro B",sans-serif',
		fontWeight: 700,
		fontSize: 22,
		color: white,
		"& [data-no-center]": {
			...row,
			height: "100%",
			fontSize: 26,
			fontWeight: "inherit",
		},
		"& article": {
			...frame(123, 0, 680, 198),
			background: "#342d2fe6",
			borderRadius: 24,
			overflow: "hidden",
			"& img": frame(27.5, 21, 113, 156),
			"& small": {
				...frame(37.5, 163, 93, 24),
				background: ink,
				...row,
				fontSize: 16,
				borderRadius: 12,
			},
			"& div": { ...frame(163, 0.5, 517, 199), overflowY: "auto", padding: 16 },
			"& span": { fontSize: 18, marginRight: 20 },
			"& p": { fontSize: 18, lineHeight: 1.45 },
		},
		"& section": {
			...frame(810, 0, 300, 198),
			background: "#342d2f",
			borderRadius: 24,
		},
		"& [data-parameter]": {
			...frame(7.7, 0, 280, 24),
			display: "flex",
			alignItems: "center",
			paddingLeft: 50,
			backgroundRepeat: "no-repeat",
			backgroundPosition: "left center",
			backgroundSize: 24,
			"& span": { marginLeft: 0 },
		},
		"& [data-parameter=mental]": {
			top: 8.8,
			"& span": { position: "absolute", left: 148.9 },
			color: "#86ffcc",
			backgroundImage: icons.mental,
		},
		"& [data-parameter=smile]": {
			top: 42.9,
			color: "#ff6e7f",
			backgroundImage: icons.smile,
		},
		"& [data-parameter=pure]": {
			top: 80.2,
			color: "#94d88a",
			backgroundImage: icons.pure,
		},
		"& [data-parameter=cool]": {
			top: 119.5,
			color: "#8dc1e5",
			backgroundImage: icons.cool,
		},
		"& [data-total]": {
			...frame(15, 152.6, 270, 45.4),
			borderTop: `2px solid ${ink}`,
			...row,
			justifyContent: "flex-start",
			paddingLeft: 5.3,
			"& span": {
				color: "#ffd64e",
				position: "absolute",
				left: 161.04,
				width: 103.95,
				textAlign: "center",
			},
		},
	},
};
