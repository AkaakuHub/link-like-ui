import type { Components, Theme } from "@mui/material/styles";
import { rhythmGameTimeSliderTokens } from "../rhythmGameTimeSliderTokens";

const tokens = rhythmGameTimeSliderTokens;

export const rhythmGameTimeSliderOverrides: Components<Theme> = {
	MuiSlider: {
		styleOverrides: {
			root: {
				"&.MuiSlider-colorError": {
					boxSizing: "border-box",
					position: "relative",
					width: tokens.width,
					height: tokens.height,
					margin: 0,
					padding: 0,
					borderRadius: 0,
					color: tokens.fillColor,
					"&::before": {
						position: "absolute",
						inset: 0,
						background: tokens.railColor,
						content: '""',
					},
					"& .MuiSlider-rail": {
						display: "none",
					},
					"& .MuiSlider-track": {
						left: 0,
						top: 0,
						height: tokens.height,
						border: 0,
						borderRadius: 0,
						background: tokens.fillColor,
						transform: "none",
						zIndex: 1,
					},
					"& .MuiSlider-thumb": { display: "none" },
				},
			},
		},
	},
};
