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
			"*::-webkit-scrollbar": {
				width: linkLikeTokens.scrollbar.size,
				height: linkLikeTokens.scrollbar.size,
			},
			"*::-webkit-scrollbar-track, *::-webkit-scrollbar-corner": {
				background: "transparent",
			},
			"*::-webkit-scrollbar-thumb": {
				borderStyle: "solid",
				borderColor: "transparent",
				borderWidth: `${linkLikeTokens.scrollbar.border} 0`,
				borderImageSource: linkLikeTokens.scrollbar.image,
				borderImageSlice: linkLikeTokens.scrollbar.slice,
				borderImageRepeat: "stretch",
				borderImageWidth: 1,
			},
		},
	},
	MuiButtonBase: {
		defaultProps: {
			disableRipple: true,
		},
	},
} satisfies Components<Theme>;
