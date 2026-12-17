import type { CSSObject } from "@mui/material/styles";
import { musicSelectMissionTokens } from "../musicSelectMissionTokens";
import { rhythmGameDeckDetailParamImages } from "../rhythmGameDeckDetailImages";
import { cream, frame, ink, row, white } from "./common";
import { levelPatterns, songPatterns } from "./patterns";
import { prepare } from "./prepare";
import { icon, showChrome } from "./showChrome";

const colors = musicSelectMissionTokens.colors;
const pill = { ...row, borderRadius: 50, backgroundColor: cream };
const selected = {
	"&[aria-pressed=true]": { backgroundColor: "var(--level)", color: white },
};
const cardLabel = {
	...pill,
	width: 140,
	height: 30,
	backgroundColor: "var(--level)",
	color: white,
	fontSize: 20,
};
const showStyles: CSSObject = {
	...Object.fromEntries(
		(["normal", "hard", "expert", "master"] as const).map((level, index) => [
			`&[data-level="${level}"]`,
			{
				"--level": colors[level],
				backgroundImage: `url("/song-flow/out_game_bg_image_${101 + index}.png")`,
			},
		]),
	),
	...showChrome,
	...prepare,
	backgroundPosition: "center",
	backgroundSize: "cover",
	fontFamily: '"Rodin Pro EB", sans-serif',
	fontWeight: 800,
	fontSynthesis: "none",
	"& [data-toolbar] select, & [data-generation], & [data-mastery], & button[data-difficulty], & [data-rank], & button[data-filter], & [data-footer], & button[data-ok], & [data-jewels]":
		{
			fontFamily: '"Rodin Pro B", sans-serif',
			fontWeight: 700,
			"& b": { fontWeight: "inherit" },
		},
	"& [data-safe]": {
		position: "absolute",
		inset: ["top", "right", "bottom", "left"]
			.map((edge) => `calc(env(safe-area-inset-${edge}) / var(--show-scale))`)
			.join(" "),
	},
	"& [data-list]": {
		...frame(0, 0, 1070, 2020),
		top: "calc(50% - 1010px)",
		touchAction: "none",
		userSelect: "none",
		overflow: "hidden",
	},
	"& button[data-song]": {
		...songPatterns,
		position: "absolute",
		left: 0,
		top: 0,
		width: 920,
		height: 210,
		backgroundColor: cream,
		borderRadius: 22,
		overflow: "hidden",

		textAlign: "left",
		...selected,
		"&[aria-pressed=true] [data-caption]": {
			backgroundColor: white,
			color: "var(--level)",
		},
		"& [data-jacket]": frame(-1.165, -6.72, 227.96, 227.96),
		"& [data-music-type]": {
			...frame(320, 29, 40, 40),
			backgroundPosition: "center",
			backgroundSize: "contain",
			backgroundRepeat: "no-repeat",
			"&[data-music-type=スマイル]": {
				backgroundImage: rhythmGameDeckDetailParamImages.smile,
			},
			"&[data-music-type=ピュア]": {
				backgroundImage: rhythmGameDeckDetailParamImages.pure,
			},
			"&[data-music-type=クール]": {
				backgroundImage: rhythmGameDeckDetailParamImages.cool,
			},
		},
		"&::before": {
			content: '""',
			...frame(271.5, 79.3, 25, 25),
			background: icon("music_select_mic"),
		},
		"& [data-title]": {
			...frame(369.27, 23, 485, 50),
			fontSize: 40,
			whiteSpace: "nowrap",
			overflow: "hidden",
			textOverflow: "ellipsis",
		},
		"& [data-singer]": {
			...frame(304.8, 79.3, 552.2, 25),
			whiteSpace: "nowrap",
			overflow: "hidden",
			fontSize: 25,
		},
		"& [data-caption=level]": { ...cardLabel, ...frame(267.7, 121.6, 140, 30) },
		"& [data-caption=score]": { ...cardLabel, ...frame(267.7, 159.5, 140, 30) },
		"& [data-number=level]": { ...frame(416.7, 124.1, 440, 25), fontSize: 25 },
		"& [data-number=score]": { ...frame(418, 162, 319.33, 25), fontSize: 25 },
		"& [data-generation]": {
			...pill,
			...frame(0, 22.27, 100, 29.68),
			fontSize: 18,
			color: ink,
		},
		"& [data-clear]": {
			...row,
			...frame(745.5, 156.67, 152.63, 31.1),
			gap: 8,
			"& i": {
				width: 30,
				height: 30,
				background: icon("ic_note_none"),
				"&[data-cleared=true]": { background: icon("ic_note_01") },
			},
		},
	},
	"& [data-selected]": {
		...frame(1109, 218.5, 683, 683),
		left: "calc(50% + 149px)",
		top: "calc(50% - 321.5px)",
		"& [data-jacket]": {
			...frame(52, 28.5, 480, 480),
			fontSize: 60,
			borderWidth: 15,
		},
	},
	"& [data-mastery]": {
		...pill,
		...frame(138, -34.5, 308, 50),
		fontSize: 24,
		backgroundColor: "var(--level)",
		color: white,
	},
	"& [data-difficulties]": {
		...row,
		...frame(31.86, 454.86, 557.28, 128.14),
		paddingLeft: 9,
		gap: 13,
		display: "grid",
		gridTemplateColumns: "repeat(4,1fr)",
		justifyItems: "center",
	},
	"& button[data-difficulty]": {
		...levelPatterns,
		color: ink,
		WebkitTextStroke: "3px white",
		paintOrder: "stroke fill",
		...pill,
		width: 120,
		height: 120,
		border: `4px solid ${ink}`,
		position: "relative",
		boxShadow: `inset 0 0 0 4px ${white}`,
		flexDirection: "column",
		fontSize: 36,
		"&[aria-pressed=true]": { backgroundColor: "var(--level)" },
		"& small": { fontSize: 18.5, position: "absolute", top: 68.87 },
		"& b": { position: "absolute", top: 27.885 },
	},
	"& [data-rate]": {
		...pill,
		...frame(1090, 810, 650, 60),
		left: "calc(50% + 130px)",
		top: "calc(50% + 270px)",
		backgroundColor: "#483f41",
		color: white,
		justifyContent: "space-between",
		paddingLeft: 24,
		fontSize: 22,
		"& span": {
			...pill,
			width: 228,
			height: 60,
			background: `linear-gradient(90deg,${colors.expert},${colors.master},#68dafd)`,
			borderRadius: "0 100px 100px 80px",
		},
	},
};
export const show: CSSObject = {
	"[data-song-flow] [data-screen=show]": showStyles,
};
