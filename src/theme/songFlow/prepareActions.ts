import type { CSSObject } from "@mui/material/styles";
import { cream, frame, ink, row, white } from "./common";
import { patterns } from "./patterns";

function surface(
	width: number,
	height: number,
	rim: number,
	angle: number,
): CSSObject {
	const inner = width - 2 * (rim + 5);
	const inside = height - 2 * (rim + 5);
	return {
		...row,
		position: "absolute",
		width,
		height,
		fontSize: 24,
		color: ink,
		"& [data-shell]": {
			position: "absolute",
			inset: `0 ${(height * Math.tan((Math.abs(angle) * Math.PI) / 180)) / 2}px`,
			borderRadius: 14,
			transform: `skewX(${angle}deg)`,
			background: cream,
			border: `${rim}px solid #736e70`,
			boxShadow: `inset 0 0 0 5px ${white}`,
			overflow: "hidden",
		},
		"& [data-gloss]": {
			...patterns(
				[(inner - 392.89) / 2, inside - 24.6 - 116.78, 392.89, 116.78],
				[inner - 205.165, inside - 231.465, 246.13, 246.13],
			),
			inset: 5,
			borderRadius: 6,
		},
		"& span": { position: "relative" },
	};
}
const settings = new URL(
	"../../assets/rhythmPrepare/ic_sc2_setting.png",
	import.meta.url,
).href;
export const prepareActions: CSSObject = {
	"& button[data-options]": {
		position: "absolute",
		width: 80,
		height: 80,
		right: 691,
		bottom: 0,
		borderRadius: "50%",
		border: `4px solid ${ink}`,
		boxShadow: `inset 0 0 0 4px ${white}`,
		background: cream,
		"& [data-gloss]": {
			...patterns(
				[-57.325, -20.5, 184.65, 54.89],
				[-66.81, -75.21, 157.62, 157.62],
				76,
			),
			inset: 4,
			borderRadius: "50%",
		},
		"&::after": {
			content: '""',
			...frame(16, 16, 40, 40),
			background: `url("${settings}") center/contain no-repeat`,
		},
	},

	"& button[data-deck-action]": {
		...surface(232.82, 76.2, 4, -18),
		top: 41,
		"&[data-deck-action=detail]": { left: 1100.75 },
		"&[data-deck-action=align]": { left: 1329.57 },
		"&[data-deck-action=auto]": { left: 1558.39 },
	},
	"& [data-swap-note]": {
		...frame(856.07, 34.6, 435, 89),
		...row,
		fontSize: 26,
		textAlign: "center",
		whiteSpace: "pre-line",
		fontFamily: '"Rodin Pro B",sans-serif',
		fontWeight: 700,
	},
	"& button[data-consume]": {
		...surface(230, 143, 5, -18),
		right: 435,
		bottom: 0,
		"& span": { ...frame(23.44, 22, 203.86, 50), ...row },
		"& b": {
			...frame(23.44, 72, 150, 50),
			transform: "skewX(-18deg)",
			...row,
			background: ink,
			color: white,
			borderRadius: 6,
			fontFamily: '"Rodin Pro B",sans-serif',
			fontWeight: 700,
			fontSize: 30,
		},
	},
	"& [data-lineup-cards][data-slide]": {
		animation: "deckEnter 200ms cubic-bezier(.333333,.666667,.666667,1) both",
		pointerEvents: "none",
	},
	"& [data-slide=left]": { "--deck-offset": "-2200px" },
	"& [data-slide=right]": { "--deck-offset": "2200px" },
	"& [data-lineup-cards][data-exit]": { animationName: "deckExit" },
	"@keyframes deckEnter": {
		from: { transform: "translateX(var(--deck-offset))" },
		to: { transform: "translateX(0)" },
	},
	"@keyframes deckExit": {
		from: { transform: "translateX(0)" },
		to: { transform: "translateX(calc(-1 * var(--deck-offset)))" },
	},
};
