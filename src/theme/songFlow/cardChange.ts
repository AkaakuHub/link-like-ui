import type { CSSObject } from "@mui/material/styles";
import {
	rhythmGameDeckDetailParamImages as icons,
	rhythmGameDeckDetailCardNoneImage,
} from "../rhythmGameDeckDetailImages";
import { accent, cream, frame, ink, row, white } from "./common";

const surface = { backgroundColor: "rgb(255 255 255 / 60%)", borderRadius: 24 };
export const cardChange: CSSObject = {
	"& [data-card-change]": {
		position: "absolute",
		inset: "176px 88px 21.85px 89px",
		fontFamily: '"Rodin Pro B",sans-serif',
		fontWeight: 700,
		fontSize: 24,
		"& article": {
			...surface,
			position: "absolute",
			inset: "0 auto 0 0",
			width: 628,
		},
		"& [data-before]": frame(75, 41, 190, 261.25),
		"& [data-after]": frame(363, 41, 190, 261.25),
		"& img, & [data-slot-empty]": {
			display: "block",
			width: "100%",
			height: "100%",
		},
		"& [data-slot-empty]": {
			borderImage: `${rhythmGameDeckDetailCardNoneImage} 64 fill / 64px`,
		},
		"& [data-attributes]": {
			...frame(30, 364, 568, 108.55),
			display: "grid",
			gridTemplateColumns: "280px 280px",
			gap: 8,
		},
		"& [data-attribute]": {
			...row,
			backgroundRepeat: "no-repeat",
			backgroundSize: 32,
			backgroundPosition: "left center",
		},
		...Object.fromEntries(
			Object.entries(icons).map(([name, backgroundImage]) => [
				`& [data-attribute=${name}]`,
				{ backgroundImage },
			]),
		),
		"& [data-center-skill]": {
			position: "absolute",
			inset: "494px 30px 0",
			overflowY: "auto",
		},
		"& [data-candidates]": {
			...surface,
			position: "absolute",
			inset: "0 0 0 650px",
		},
		"& button[data-detach]": {
			position: "absolute",
			right: 710.575,
			top: -141,
			width: 143,
			height: 50,
			background: cream,
			borderRadius: 25,
			fontSize: 26,
			"&:disabled": { opacity: 0.5 },
		},
		"& [data-scroll]": {
			position: "absolute",
			inset: "15px 20px 140px",
			display: "grid",
			gridTemplateColumns: "repeat(4,180px)",
			gridAutoRows: 247.5,
			gap: "14px 16px",
			justifyContent: "center",
			paddingTop: 10,
			"& button": {
				width: 180,
				height: 247.5,
				"&:disabled": { opacity: 0.5 },
				"&[aria-pressed=true]": { outline: `6px solid ${accent}` },
			},
		},
		"& button[data-apply]": {
			position: "absolute",
			bottom: 25,
			right: 21,
			width: 310,
			height: 88,
			fontSize: 28,
			borderRadius: 16,
			background: accent,
			color: ink,
			boxShadow: `inset 0 0 0 4px ${ink},inset 0 0 0 9px ${white}`,
		},
	},
};
