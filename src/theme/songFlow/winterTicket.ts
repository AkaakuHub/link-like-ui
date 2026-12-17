import type { CSSObject } from "@mui/material/styles";
import { frame, row } from "./common";

const face = "#f3fafe";
const blue = "#72c2eb";
const ice = "#a3d8f2";
const text = "#394044";
const branch = `linear-gradient(90deg, transparent 46%,currentColor 46% 54%,transparent 54%)`;
const flake = (x: number, y: number, size: number): CSSObject => ({
	...frame(x, y, size, size),
	color: "#d5ecf9",
	opacity: 0.6,
	"& i": {
		position: "absolute",
		inset: 0,
		background: branch,
		"&:nth-child(2)": { transform: "rotate(60deg)" },
		"&:nth-child(3)": { transform: "rotate(120deg)" },
		"&::before,&::after": {
			content: '""',
			position: "absolute",
			inset: "8% 28% 64%",
			backgroundColor: "currentColor",
			clipPath: "polygon(0 0,50% 62%,100% 0,100% 35%,50% 100%,0 35%)",
		},
		"&::after": { transform: "rotate(180deg)", inset: "64% 28% 8%" },
	},
});
export const winterTicket: CSSObject = {
	position: "relative",
	width: 585,
	height: 230,
	background: `linear-gradient(105deg,${blue},#50b8ed)`,
	color: text,
	overflow: "hidden",
	"& [data-paper]": {
		...frame(16, 9, 500, 200),
		borderRadius: 16,
		overflow: "hidden",
		backgroundColor: face,
	},
	"& [data-stub]": {
		...frame(515, 9, 61, 200),
		borderRadius: 16,
		backgroundColor: face,
		"&::before": {
			content: '""',
			...frame(11, 36, 38, 109),
			background:
				"repeating-linear-gradient(#d5ecf9 0 3px,transparent 3px 5px,#d5ecf9 5px 9px,transparent 9px 13px)",
		},
	},
	"& [data-flake]": {
		pointerEvents: "none",
		"&:nth-child(1)": flake(118, -39, 88),
		"&:nth-child(2)": flake(74, 105, 116),
		"&:nth-child(3)": flake(306, 2, 132),
		"&:nth-child(4)": flake(15, 45, 68),
	},
	"& [data-season]": {
		...frame(16, 39, 200, 32),
		fontSize: 24,
		background: `radial-gradient(circle at 16px 16px,#c3e6f7 0 16px,transparent 16.5px),radial-gradient(circle at 48px 16px,${ice} 0 16px,transparent 16.5px),${blue}`,
		borderRadius: "0 25px 25px 0",
	},
	"& strong": {
		...row,
		...frame(136, 95, 265, 36),
		fontSize: 48,
		letterSpacing: 5,
		fontWeight: 800,
		lineHeight: 1,
	},
	"& b": {
		...row,
		...frame(413, 69, 80, 80),
		borderRadius: "50%",
		backgroundColor: ice,
		fontSize: 42,
	},
	"& [data-chevrons]": {
		...frame(36, 103, 92, 21),
		display: "flex",
		"& i": {
			width: 12,
			marginRight: -2,
			backgroundColor: text,
			clipPath: "polygon(0 10%,22% 0,100% 50%,22% 100%,0 90%,66% 50%)",
		},
	},
	"& [data-route]": {
		...frame(104, 183, 470, 4),
		background: `radial-gradient(circle,${ice} 0 2px,transparent 2.2px) left center / 8px 4px repeat-x`,
	},
	"& [data-pin]": {
		position: "absolute",
		top: 157,
		left: 201,
		width: 16,
		height: 24,
		borderRadius: "50% 50% 50% 50% / 33% 33% 67% 67%",
		background: `radial-gradient(circle at 50% 33%,${face} 0 4px,${blue} 4.5px)`,
		"& + [data-pin]": { left: 397 },
		"&::after": {
			content: '""',
			...frame(0, 25, 16, 7),
			borderRadius: "50%",
			backgroundColor: blue,
		},
	},
	"& [data-plane]": {
		...frame(29, 162, 71, 37),
		backgroundColor: blue,
		clipPath:
			"polygon(0 66%,12% 54%,2% 9%,12% 9%,27% 37%,76% 32%,94% 42%,100% 58%,93% 64%,57% 69%,38% 100%,28% 100%,35% 69%,11% 72%,0 72%)",
		"&::before": {
			content: '""',
			...frame(22, 17, 41, 4),
			background: `radial-gradient(circle,${face} 0 1.8px,transparent 2px) left center / 7px 4px repeat-x`,
		},
	},
};
