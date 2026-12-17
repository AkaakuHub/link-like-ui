import type { CSSObject } from "@mui/material/styles";
import { accent, cream, frame, white } from "./common";

type Rect = readonly [number, number, number, number];
export function patterns(shine: Rect, dots: Rect, shineAlpha = 89): CSSObject {
	return {
		position: "absolute",
		overflow: "hidden",
		pointerEvents: "none",
		"&::before": {
			content: '""',
			...frame(...shine),
			borderRadius: "50%",
			backgroundColor: white,
			opacity: shineAlpha / 255,
		},
		"&::after": {
			content: '""',
			...frame(...dots),
			background:
				'url("/song-flow/ui_sc2_button_dot.png") center / 100% 100% no-repeat',
			opacity: 76 / 255,
		},
	};
}
export const songPatterns: CSSObject = {
	"& [data-gloss]": {
		...patterns(
			[-0.465, -165.16, 963.35, 286.34],
			[688.065, -69.935, 295.87, 295.87],
		),
		inset: 0,
		borderRadius: 22,
	},
};
export const levelPatterns: CSSObject = {
	"& [data-gloss]": {
		...patterns(
			[-37.725, -2.89, 184.65, 54.89],
			[-26.81, -35.21, 157.62, 157.62],
		),
		inset: 4,
		borderRadius: "50%",
	},
};
const rim = "#736e70";
const layer = (inset: number, path: string, color: string): CSSObject => ({
	content: '""',
	position: "absolute",
	inset,
	clipPath: `path("${path}")`,
	backgroundColor: color,
	pointerEvents: "none",
});
export const actionPatterns: CSSObject = {
	"& [data-shell]": {
		position: "absolute",
		inset: 0,
		filter: "drop-shadow(8.1px 5.7px 0 rgb(0 0 0 / 24%))",
		"&::before": layer(
			0,
			"M57 0H368A25 25 0 0 1 391.5 33L360 126A25 25 0 0 1 336 143H25A25 25 0 0 1 1.5 110L33 17A25 25 0 0 1 57 0Z",
			rim,
		),
		"&::after": layer(
			5,
			"M51 1H364A19 19 0 0 1 382 26L350 119A19 19 0 0 1 332 132H19A19 19 0 0 1 1 107L33 14A19 19 0 0 1 51 1Z",
			white,
		),
	},
	"& [data-gloss]": {
		...patterns(
			[-9.945, -50.49, 392.89, 116.78],
			[167.835, -108.465, 246.13, 246.13],
		),
		...layer(
			10,
			"M46 1H359A14 14 0 0 1 372 20L340 113A14 14 0 0 1 327 122H14A14 14 0 0 1 1 103L33 10A14 14 0 0 1 46 1Z",
			accent,
		),
	},
};
export const footerPatterns: CSSObject = {
	"& [data-shell]": {
		position: "absolute",
		inset: 0,
		filter: "drop-shadow(3.09px 3.4px 0 rgb(0 0 0 / 24%))",
		"&::before": layer(
			0,
			"M29 0.5H231Q248 0.5 243 18L225 73Q222 84 213 84H13Q-4 84 1 66L18 10Q21 0.5 29 0.5Z",
			rim,
		),
		"&::after": layer(
			4,
			"M26 0.5H226Q239 0.5 235 14L217 68Q215 76 207 76H10Q-2 76 1 63L18 8Q20 0.5 26 0.5Z",
			white,
		),
	},
	"& [data-gloss]": {
		...patterns([-6.81, -41.35, 251.99, 74.9], [74.62, -98.39, 178.7, 178.7]),
		...layer(
			9,
			"M23 0.5H220Q229 0.5 226 9L208 60Q206 66 201 66H6Q-1 66 1 58L17 6Q19 0.5 23 0.5Z",
			cream,
		),
	},
};
