import type { CSSObject } from "@mui/material/styles";
import {
	rhythmGameDeckDetailCardNoneImage,
	rhythmGameDeckDetailCardNonePlusImage,
} from "../rhythmGameDeckDetailImages";
import { cream, frame, ink, white } from "./common";
import { patterns } from "./patterns";

const panel = new URL(
	"../../assets/rhythmPrepare/ui_sc2_formation_frame.png",
	import.meta.url,
).href;
const prev = new URL(
	"../../assets/rhythmPrepare/ui_sc2_prev_a.png",
	import.meta.url,
).href;
const next = new URL(
	"../../assets/rhythmPrepare/ui_sc2_next_a.png",
	import.meta.url,
).href;
const back = new URL(
	"../../assets/rhythmPrepare/ui_sc2_ic_back.png",
	import.meta.url,
).href;
const arrow: CSSObject = {
	width: 76.4,
	height: 101.6,
	position: "absolute",
	top: 244.2,
	backgroundSize: "contain",
	backgroundRepeat: "no-repeat",
};
export const prepareFrame: CSSObject = {
	"& button[data-return]": {
		...frame(40, 30, 120, 120),
		borderRadius: "50%",
		border: `4px solid ${ink}`,
		boxShadow: `inset 0 0 0 4px ${white}`,
		background: cream,
		"& [data-gloss]": {
			...patterns(
				[-37.725, -2.89, 184.65, 54.89],
				[-26.81, -35.21, 157.62, 157.62],
			),
			inset: 4,
			borderRadius: "50%",
		},
		"&::after": {
			content: '""',
			...frame(34, 37, 46, 40),
			background: `url("${back}") center/contain no-repeat`,
		},
	},
	"& [data-lineup]::before": {
		content: '""',
		...frame(77, 0, 1766, 590),
		borderImage: `url("${panel}") 56 fill / 56px`,
		pointerEvents: "none",
	},
	"& button[data-prev]": {
		...arrow,
		left: 38.2,
		backgroundImage: `url("${prev}")`,
	},
	"& button[data-next]": {
		...arrow,
		right: 38.2,
		backgroundImage: `url("${next}")`,
	},
	"& [data-lineup-cards] button[data-empty=true]": {
		borderImage: `${rhythmGameDeckDetailCardNoneImage} 64 fill / 64px`,
		"&::after": {
			content: '""',
			...frame(100, 150.625, 70, 70),
			background: `${rhythmGameDeckDetailCardNonePlusImage} center/contain no-repeat`,
		},
	},
};
