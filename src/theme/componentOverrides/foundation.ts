import type { Components, Theme } from "@mui/material/styles";
import { linkLikeTokens } from "../tokens";

export const foundationOverrides = {
	MuiCssBaseline: {
		styleOverrides: {
			"html, body, #app": {
				minHeight: "100%",
			},
			body: {
				margin: 0,
				color: linkLikeTokens.color.text,
				backgroundColor: linkLikeTokens.color.white,
				fontSynthesis: "none",
			},
			"*": {
				boxSizing: "border-box",
			},
		},
	},
	MuiButtonBase: {
		defaultProps: {
			disableRipple: true,
		},
	},
} satisfies Components<Theme>;
