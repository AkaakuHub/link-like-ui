import { createTheme } from "@mui/material/styles";
import { linkLikeComponentOverrides } from "./componentOverrides";
import { linkLikeTokens } from "./tokens";

export const linkLikeTheme = createTheme({
	cssVariables: true,
	palette: {
		mode: "light",
		primary: {
			main: linkLikeTokens.color.primary,
			contrastText: linkLikeTokens.color.white,
		},
		text: {
			primary: linkLikeTokens.color.text,
			secondary: linkLikeTokens.color.text,
			disabled: linkLikeTokens.color.disabledText,
		},
		background: {
			default: linkLikeTokens.color.white,
			paper: linkLikeTokens.color.white,
		},
		action: {
			disabled: linkLikeTokens.color.disabledText,
			disabledBackground: linkLikeTokens.color.disabledBackground,
			disabledOpacity: linkLikeTokens.interaction.disabledOpacity,
		},
	},
	typography: {
		fontFamily: '"Noto Sans JP", sans-serif',
		fontSize: 12,
		fontWeightRegular: 500,
		fontWeightMedium: 500,
		fontWeightBold: 500,
		h1: {
			fontSize: linkLikeTokens.typography.pageTitle,
			fontWeight: 500,
			lineHeight: "normal",
		},
		h2: {
			fontSize: linkLikeTokens.typography.popupTitle,
			fontWeight: 500,
			lineHeight: "normal",
		},
		h3: {
			fontSize: linkLikeTokens.typography.listTitle,
			fontWeight: 500,
			lineHeight: "normal",
		},
		h4: {
			fontSize: linkLikeTokens.typography.tab,
			fontWeight: 500,
			lineHeight: "normal",
		},
		h5: {
			fontSize: linkLikeTokens.typography.body,
			fontWeight: 500,
			lineHeight: "normal",
		},
		h6: {
			fontSize: linkLikeTokens.typography.itemTitle,
			fontWeight: 500,
			lineHeight: "normal",
		},
		subtitle1: {
			fontSize: linkLikeTokens.typography.body,
			fontWeight: 500,
			lineHeight: "normal",
		},
		subtitle2: {
			fontSize: linkLikeTokens.typography.itemTitle,
			fontWeight: 500,
			lineHeight: "normal",
		},
		body1: {
			fontSize: linkLikeTokens.typography.body,
			fontWeight: 500,
			lineHeight: "normal",
		},
		body2: {
			fontSize: linkLikeTokens.typography.itemTitle,
			fontWeight: 500,
			lineHeight: "normal",
		},
		caption: {
			fontSize: linkLikeTokens.typography.compactTab,
			fontWeight: 500,
			lineHeight: "normal",
		},
		overline: {
			fontSize: linkLikeTokens.typography.supporting,
			fontWeight: 500,
			lineHeight: "normal",
			textTransform: "none",
		},
		button: {
			fontSize: linkLikeTokens.popup.bodyFontSize,
			fontWeight: 500,
			lineHeight: "normal",
			textTransform: "none",
		},
	},
	shape: {
		borderRadius: 0,
	},
	transitions: {
		duration: {
			shortest: linkLikeTokens.interaction.fadeDurationMs,
			shorter: linkLikeTokens.interaction.fadeDurationMs,
			short: linkLikeTokens.interaction.fadeDurationMs,
			standard: linkLikeTokens.interaction.fadeDurationMs,
		},
	},
	components: linkLikeComponentOverrides,
});
