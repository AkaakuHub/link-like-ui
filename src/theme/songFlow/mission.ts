import type { CSSObject } from "@mui/material/styles";
import { cream, frame, ink, white } from "./common";

const box = "#ff92d8";
const line = "#714932";
export const mission: CSSObject = {
	position: "relative",
	width: 170,
	height: 170,
	isolation: "isolate",
	color: ink,
	fontSize: 26,
	fontWeight: 800,
	letterSpacing: -1,
	"&::before": {
		content: '""',
		...frame(24, 29, 120, 120),
		borderRadius: "50%",
		border: `4px solid ${ink}`,
		boxShadow: `inset 0 0 0 5px ${white},0 3px 1px ${ink}55`,
		background: `radial-gradient(ellipse 145px 46px at 52% 10%,${white}80 99%,transparent),radial-gradient(circle,${white}80 0 3px,transparent 3.5px) 0 0/12px 12px,radial-gradient(circle,${white}80 0 3px,transparent 3.5px) 6px 6px/12px 12px,${cream}`,
		zIndex: -1,
	},
	"& span": {
		...frame(0, 94, 170, 34),
		WebkitTextStroke: `7px ${white}`,
		paintOrder: "stroke fill",
		zIndex: 1,
	},
	"& [data-box]": {
		...frame(47, 20, 74, 66),
		background: line,
		clipPath: "polygon(0 16%,49% 0,100% 16%,91% 79%,50% 100%,9% 79%)",
		"&::before": {
			content: '""',
			position: "absolute",
			inset: 4,
			clipPath: "inherit",
			background: `linear-gradient(102deg,transparent 28%,${box} 29% 41%,transparent 42% 61%,${box} 62% 74%,transparent 75%),linear-gradient(90deg,#fff7e6 50%,#eadabf 50%)`,
		},
	},
	"& [data-ribbon]": {
		...frame(56, 16, 55, 27),
		background: `linear-gradient(135deg,${box},#ffcbe9,${box})`,
		borderRadius: "45% 60%",
		rotate: "-10deg",
		clipPath:
			"polygon(0 6%,24% 0,50% 47%,80% 6%,100% 25%,80% 96%,47% 71%,10% 100%)",
	},
};
